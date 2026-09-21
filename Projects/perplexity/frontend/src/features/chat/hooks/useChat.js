import { useDispatch, useSelector } from 'react-redux';
import { initializeSocketConnection } from '../service/chat.soket';
import {
  sendMessage, getChats, getMessages,
  deleteChat as deleteChatApi, submitMessageFeedback,
} from '../service/chat.api';
import {
  addNewMessage, setMessages, createNewChat, setChats,
  setCurrentChatId, setError, clearError, setLoading, setMessageFeedback,
  removeLastAssistantMessage, startStreamingMessage,
  finaliseStreamingMessage, deleteChatFromState, replaceOptimisticChat, clearCurrentChat,
} from '../chat.slice';

// Normalize database "ai" role identifier to "assistant"
const norm = r => (r === 'ai' ? 'assistant' : r);

export const useChat = () => {
  const dispatch = useDispatch();
  const chats = useSelector(s => s.chat.chats || {});
  const currentChatId = useSelector(s => s.chat.currentChatId);

  // ── Send message ──────────────────────────────────────────────────────
  async function handleSendMessage({ message, chatId }) {
    const isNew = !chatId;
    const activeChatId = chatId || `temp-${Date.now()}`;

    try {
      dispatch(setLoading(true));
      dispatch(clearError());

      // Optimistic user bubble + streaming placeholder
      if (isNew) {
        const tempTitle = message.trim().slice(0, 35) + (message.trim().length > 35 ? '…' : '');
        dispatch(createNewChat({ chatId: activeChatId, title: tempTitle }));
      }

      dispatch(addNewMessage({ chatId: activeChatId, content: message, role: 'user' }));
      dispatch(startStreamingMessage({ chatId: activeChatId }));
      dispatch(setCurrentChatId(activeChatId));

      const data = await sendMessage({ message, chatId: isNew ? null : chatId });
      const { chat, aiMessage, AiMessage, title } = data;
      const aiContent = aiMessage?.content || AiMessage || '';

      if (isNew && chat?._id) {
        dispatch(replaceOptimisticChat({
          tempChatId: activeChatId,
          realChatId: chat._id,
          title: chat.title || title,
          aiContent,
        }));
        // Refresh sidebar chats in background — silent=true avoids disrupting the active chat view
        handleGetChats(true);
      } else {
        dispatch(finaliseStreamingMessage({ chatId: activeChatId, finalContent: aiContent }));
      }
    } catch (err) {
      const status = err.response?.status;
      const backendMsg = err.response?.data?.message;

      const friendly = status === 429
        ? "⏱️ AI quota limit reached. Please wait a minute and try again."
        : backendMsg || '⚠️ Something went wrong. Please try again.';

      dispatch(finaliseStreamingMessage({
        chatId: activeChatId,
        finalContent: friendly,
      }));
      dispatch(setError(friendly));
    } finally {
      dispatch(setLoading(false));
    }
  }

  // ── Open existing chat ────────────────────────────────────────────────
  async function handleOpenChat(chatId) {
    try {
      // Step 1: switch title context immediately
      dispatch(setCurrentChatId(chatId));
      dispatch(setError(null));

      // Step 2: fetch absolute truths from server bypassing volatile UI caches
      const data = await getMessages(chatId);
      const raw = data?.messages || [];

      // Step 3: structure application metrics correctly
      const formatted = raw.map(m => ({
        id: m._id || `msg-${Date.now()}-${Math.random()}`,
        content: m.content,
        role: norm(m.role), 
        feedback: null,
        isStreaming: false,
      }));

      // Step 4: Fallback label management if user loaded app directly on deep link
      const existingTitle = chats[chatId]?.title || 'Untitled Chat';

      // Step 5: Replace collection context
      dispatch(setMessages({ chatId, messages: formatted, title: existingTitle }));

    } catch (err) {
      console.error('handleOpenChat error:', err);
      dispatch(setError('Failed to load chat. Please try again.'));
    }
  }

  // ── Load sidebar list ─────────────────────────────────────────────
  // silent=true: skip loading spinner (used for background refreshes)
  async function handleGetChats(silent = false) {
    try {
      if (!silent) dispatch(setLoading(true));
      const data = await getChats();
      const list = data?.chats || [];

      const map = list.reduce((acc, c) => {
        acc[c._id] = {
          id: c._id,
          title: c.title,
          messages: [],
          lastUpdated: c.updatedAt || c.createdAt,
        };
        return acc;
      }, {});

      dispatch(setChats(map));
    } catch (err) {
      if (!silent) dispatch(setError(err.message));
    } finally {
      if (!silent) dispatch(setLoading(false));
    }
  }

  // ── Delete ────────────────────────────────────────────────────────────
  async function handleDeleteChat(chatId) {
    dispatch(deleteChatFromState(chatId));
    try {
      await deleteChatApi(chatId);
    } catch (err) {
      dispatch(setError(err.message));
      await handleGetChats();
    }
  }

  // ── Regenerate ────────────────────────────────────────────────────────
  async function handleRegenerateResponse() {
    if (!currentChatId) return;
    const msgs = chats[currentChatId]?.messages || [];
    const last = [...msgs].reverse().find(m => m.role === 'user');
    if (!last) return;
    dispatch(removeLastAssistantMessage({ chatId: currentChatId }));
    await handleSendMessage({ message: last.content, chatId: currentChatId });
  }

  // ── Feedback ──────────────────────────────────────────────────────────
  async function handleMessageFeedback({ chatId, messageId, feedback }) {
    dispatch(setMessageFeedback({ chatId, messageId, feedback }));
    try {
      await submitMessageFeedback({ messageId, feedback });
    } catch {
      dispatch(setMessageFeedback({ chatId, messageId, feedback: null }));
    }
  }

  const handleNewChat = () => dispatch(clearCurrentChat());

  return {
    initializeSocketConnection,
    handleSendMessage,
    handleGetChats,
    handleOpenChat,
    handleDeleteChat,
    handleRegenerateResponse,
    handleMessageFeedback,
    handleNewChat,
  };
};