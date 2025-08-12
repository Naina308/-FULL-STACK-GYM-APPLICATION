import React from "react";

const WorkoutSessions = () => {
  return (
    <section className="workout_session">
      <div className="wrapper">
        <h1>TOP WORKOUT SESSION</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur,
          quisquam. Eaque alias, blanditiis quidem maiores illo unde ipsam!
        </p>
        <img src="/img5.jpg" alt="workout" />
      </div>
      <div className="wrapper">
        <h1>FEATURED BOOTCAMPS</h1>
<p>
  Join our exclusive bootcamps designed to challenge your limits and help you
  achieve your fitness goals. Train with expert coaches, follow proven
  programs, and see real results.
</p>

<div className="bootcamps">
  <div>
    <h4>Strength & Conditioning</h4>
    <p>
      Build power, endurance, and functional fitness through dynamic
      full-body workouts designed for all skill levels.
    </p>
  </div>

  <div>
    <h4>Weight Loss & Transformation</h4>
    <p>
      Burn fat, tone your body, and boost your metabolism with high-intensity
      training sessions tailored to you.
    </p>
  </div>

  <div>
    <h4>Athletic Performance</h4>
    <p>
      Improve speed, agility, and stamina with sports-focused drills that
      enhance competitive performance.
    </p>
  </div>

  <div>
    <h4>Flexibility & Mobility</h4>
    <p>
      Enhance your range of motion, prevent injuries, and recover faster
      through guided mobility and stretching routines.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkoutSessions;
