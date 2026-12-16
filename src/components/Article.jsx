import React from "react";

// Coffee cup per 5 minutes under 30; bento box per 10 minutes from 30 up.
function readingTime(minutes) {
  const emoji = minutes < 30 ? "☕️" : "🍱";
  const size = minutes < 30 ? 5 : 10;
  return `${emoji.repeat(Math.ceil(minutes / size))} ${minutes} min read`;
}

function Article({ title, date = "January 1, 1970", preview, minutes }) {
  return (
    <article>
      <h3>{title}</h3>
      <small>{date}</small>
      {minutes && <span> • {readingTime(minutes)}</span>}
      <p>{preview}</p>
    </article>
  );
}

export default Article;