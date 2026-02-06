const SkillTag = ({ label, skill, type }) => {
  return (
    <div className={`skill-tag ${type}`}>
      <span>{label}</span>
      <strong>{skill}</strong>
    </div>
  );
};

export default SkillTag;
