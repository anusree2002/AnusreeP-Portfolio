import React from "react";
import "/src/CodeCard.css";

const CodeCard = () => {
  return (
    
    <div className="card">
      <div className="tools">
        <div className="circle"><span className="red box"></span></div>
        <div className="circle"><span className="yellow box"></span></div>
        <div className="circle"><span className="green box"></span></div>
      </div>
            <hr style={{color:'pink'}} />
      <pre className="code">
        <span className="keyword">const</span> <span className="var">coder</span> = {"{"}
        {"\n"}  <span className="prop">name</span>: <span className="string">'Anusree P'</span>,
        {"\n"}  <span className="prop">skills</span>: [
        {"\n"}    <span className="string">'React'</span>, <span className="string">'JavaScript'</span>, <span className="string">'HTML'</span>,
            <span className="string">'Python'</span>, <span className="string">'C++'</span>, <span className="string">'MySql'</span>,
        {"\n"}    <span className="string">'MongoDB'</span>, <span className="string">'C'</span>
        {"\n"}  ],
        {"\n"}  <span className="prop">hardWorker</span>: <span className="bool">true</span>,
        {"\n"}  <span className="prop">quickLearner</span>: <span className="bool">true</span>,
        {"\n"}  <span className="prop">problemSolver</span>: <span className="bool">true</span>,
        {"\n\n"}  <span className="prop">hireable</span>: <span className="keyword">function</span>() {"{"}
        {"\n"}    <span className="keyword">return</span> (
        {"\n"}      <span className="keyword">this</span>.hardWorker &&
        {"\n"}      <span className="keyword">this</span>.problemSolver &&
        {"\n"}      <span className="keyword">this</span>.skills.length &gt;= <span className="number">5</span>
        {"\n"}    );
        {"\n"}  {"}"},
        {"\n"}{"}"};
      </pre>
    </div>
  );
};

export default CodeCard;
