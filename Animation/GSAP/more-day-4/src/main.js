import './style.css'

import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(Flip, SplitText);

/* ==========================
   TITLE ANIMATION
========================== */

const headingSplit = new SplitText(".title h1", {
  type: "lines,chars"
});

gsap.from(headingSplit.chars, {
  yPercent: 100,
  opacity: 0,
  duration: 1.2,
  ease: "expo.out",
  stagger: {
    each: 0.04,
    from: "center"
  }
});

/* ==========================
   PROJECT DATA
========================== */

const projects = {
  first: {
    title: "Spotify Clone",
    desc: "Built using React, Node.js and MongoDB. Includes authentication, playlists and music search."
  },

  second: {
    title: "Quiz App",
    desc: "A MERN based quiz application with timer, score tracking and admin panel."
  }
};

/* ==========================
   ELEMENTS
========================== */

const img = document.querySelector(".specialImg");
const img2 = document.querySelector(".specialImg2");

const title = document.querySelector("#projectTitle");
const desc = document.querySelector("#projectDesc");

let currentSplit;

/* ==========================
   FLIP + CONTENT
========================== */

img.addEventListener("click", () => {

  const state = Flip.getState(img);
  const state2 = Flip.getState(img2);

  document.querySelector(".imageGallery").appendChild(img2);
  document.querySelector(".previewImage").appendChild(img);

  Flip.from(state, {
    duration: 1.3,
    ease: "power3.inOut",
    absolute: true,
    scale: true
  });

  Flip.from(state2, {
    duration: 1.3,
    ease: "power3.inOut",
    absolute: true,
    scale: true,

    onComplete: () => {

      gsap.to(".projectStory", {
        opacity: 0,
        y: 20,
        duration: 0.2,

        onComplete: () => {

          title.textContent = projects.first.title;
          desc.textContent = projects.first.desc;

          if (currentSplit) {
            currentSplit.revert();
          }

          currentSplit = new SplitText(".projectStory", {
            type: "lines"
          });

          gsap.set(".projectStory", {
            opacity: 1,
            y: 0
          });

          gsap.from(currentSplit.lines, {
            yPercent: 100,
            opacity: 0,
            duration: 1.2,
            ease: "expo.out",
            stagger: {
              each: 0.04,
              from: "center"
            }
          });

        }
      });

    }
  });

});