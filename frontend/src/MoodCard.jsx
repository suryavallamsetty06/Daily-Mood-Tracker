function MoodCard({ mood }) {
  return (
   <div className="mood-card">
  <h3>{mood.userName}</h3>
  <p>Mood: {mood.mood}</p>
  <p>{mood.note}</p>
  <p>{new Date(mood.date).toDateString()}</p>
</div> 
  );
}

export default MoodCard;