import React from "react";
import "./Sidebar.css";

export default function RightSidebar() {
  return (
    <aside className="right-sidebar">
      <h3 className="section-title">Staff Picks</h3>
      <div className="staff-picks">
        <div className="pick">
          <img src="https://via.placeholder.com/25" alt="Michelle" className="avatar" />
          <div>
            <p className="name">Michelle Glauser</p>
            <p className="post-title">How the #ILookLikeAnEngineer Ad Campaign Happened Ten Years Ago</p>
            <p className="date">Aug 3</p>
          </div>
        </div>
        {/* Repeat for other picks */}
      </div>

      <h3 className="section-title">Recommended topics</h3>
      <div className="topics">
        <span className="topic">Self Improvement</span>
        <span className="topic">Technology</span>
        <span className="topic">Data Science</span>
      </div>
    </aside>
  );
}
