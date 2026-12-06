import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";
import sportImage from "./assets/sports.jpg";
import medalImage from "./assets/medals.jpg";


export function ExtraCurriculars() {

  return (
    <div>
      <h1>Beyond the Classroom</h1>
<p>We believe that some of life's most valuable lessons are learnt outside the classroom. Students are encouraged to participate in a wide range of activities that promote creativity, confidence, teamwork, leadership and sportsmanship.</p>
<p>School life at Sherwood includes:</p>
<ul>
<li>Sports and physical education</li>
<li>Inter-house competitions</li>
<li>Music, dance, art and cultural activities</li>
<li>Public speaking and literary activities</li>
<li>Educational excursions and exposure trips</li>
<li>School fairs and community-based activities</li>
<li>Leadership opportunities and student responsibilities</li>
<li>Life skills and personality development</li>
</ul>
<p>Through these experiences, students learn to appreciate healthy competition, celebrate individual differences, work collaboratively and develop a sense of belonging.</p>

<h2>Our Campus and Facilities</h2>
<p>Sherwood continually invests in its infrastructure and learning resources to provide students with a comfortable, engaging and secure educational environment.</p>
<p>Our facilities include:</p>
<ul>
<li>Technology-enabled smart classrooms</li>
<li>A computer laboratory equipped with 50 computer systems</li>
<li>Science laboratory</li>
<li>School library</li>
<li>Football field and basketball court</li>
<li>Indoor games room</li>
<li>Dedicated early childhood learning spaces</li>
<li>Sick room</li>
<li>CCTV surveillance</li>
<li>School transport facilities</li>
</ul>
<div class="ecimages">
<img src= {sportImage} alt= "Students participating in sports activities"/> <img src= {medalImage} alt= "Students victorious after an event"/> 
</div>

    </div>
  );
}
