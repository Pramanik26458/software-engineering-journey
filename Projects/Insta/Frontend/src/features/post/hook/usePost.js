import { useContext, useEffect, useCallback } from "react";
import { getFeed, createPost,likePost,dislikePost} from "../services/post.api";
import { PostContext } from "../post.context";

export const usePost = () => {
  const context = useContext(PostContext);

  const {
    loading,
    setLoading,

    post,

    feed,
    setFeed,
  } = context;

  const handleGetFeed = useCallback(async () => {
    try {
      setLoading(true);

      const data = await getFeed();

      setFeed(data.posts);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }, [setLoading, setFeed]);

  const handleCreatePost = async (imageFile, caption) => {
    try {
      setLoading(true);
      const data = await createPost(imageFile, caption);
      setFeed([data.post, ...feed]);
      setLoading(false);
    } catch (err) {
      console.log(err);
    }
  };

  const handleLike = async (postId) => {
    // optimistic update: flip isLiked immediately, roll back on failure
    setFeed((prevFeed) =>
      prevFeed.map((p) =>
        p._id === postId ? { ...p, isLiked: true } : p
      )
    );

    try {
      await likePost(postId);
    } catch (err) {
      console.log(err);
      setFeed((prevFeed) =>
        prevFeed.map((p) =>
          p._id === postId ? { ...p, isLiked: false } : p
        )
      );
    }
  };

  const handleDislike = async (postId) => {
    // optimistic update: flip isLiked immediately, roll back on failure
    setFeed((prevFeed) =>
      prevFeed.map((p) =>
        p._id === postId ? { ...p, isLiked: false } : p
      )
    );

    try {
      await dislikePost(postId);
    } catch (err) {
      console.log(err);
      setFeed((prevFeed) =>
        prevFeed.map((p) =>
          p._id === postId ? { ...p, isLiked: true } : p
        )
      );
    }
  };

  useEffect(() => {
    handleGetFeed();
  }, [handleGetFeed]);

  return {
    loading,
    feed,
    post,
    handleGetFeed,
    handleCreatePost,
    handleLike,
    handleDislike,
  };
};
