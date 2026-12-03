/* ===================== Road to Mastery (Nova Code Forge 19.9) =====================
   Two ordered paths that combine the new Foundations Course, concept lessons, predict-the-output, debugging drills and practice. */
(() => {
  const J = n => 'JS Practice · ' + n, P = n => 'Python Practice · ' + n;
  window.LEARNING_PATHS.push(
    { id: 'master-js', icon: '🏆', title: 'Master JavaScript', desc: 'Foundations first, then concepts, predicting output, debugging and practice, in teaching order.', steps: ['Foundations Course · JavaScript', 'Mastery Concepts', 'Predict the Output', 'Debugging Drills · JavaScript', 'Debugging Drills II · JavaScript', J('Beginner Drills'), J('Easy Drills'), J('Medium Challenges'), J('Hard Challenges'), J('Expert Challenges')] },
    { id: 'master-py', icon: '🏆', title: 'Master Python', desc: 'The same road in Python: foundations, concepts, predicting output, debugging and practice.', steps: ['Foundations Course · Python', 'Mastery Concepts', 'Predict the Output', 'Debugging Drills · Python', 'Debugging Drills II · Python', P('Beginner Drills'), P('Easy Drills'), P('Medium Challenges'), P('Hard Challenges'), P('Expert Challenges')] }
  );
})();
