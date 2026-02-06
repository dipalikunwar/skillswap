const AddSkill = ({ user }) => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Add Your Skills</h2>

        <input
          type="text"
          placeholder="Skill you can teach"
        />

        <input
          type="text"
          placeholder="Skill you want to learn"
        />

        <button className="auth-btn">
          Save Skills
        </button>
      </div>
    </div>
  );
};

export default AddSkill;
