import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SkillTag from "../components/SkillTag";
import UserCard from "../components/UserCard";
import { matchSkills } from "../utils/matchSkills";

const Home = ({ user, setUser }) => {
  const currentUser = user || {
    name: "Guest",
    canTeach: "Android",
    wantsToLearn: "DSA"
  };

  const users = [
    { name: "Aman", canTeach: "DSA", wantsToLearn: "Android" },
    { name: "Neha", canTeach: "Android", wantsToLearn: "UI/UX" },
    { name: "Rahul", canTeach: "DSA", wantsToLearn: "React" },
    { name: "Priya", canTeach: "React", wantsToLearn: "Android" }
  ];

  const matches = matchSkills(currentUser, users);
  const perfectMatches = matches.filter(u => u.score === 100);
  const partialMatches = matches.filter(u => u.score === 50);

  return (
    <>
      <Navbar user={user} setUser={setUser} />
      <Hero isLoggedIn={!!user} />

      <div className="skills-row">
        <SkillTag
          label="Can Teach"
          skill={currentUser.canTeach}
          type="green"
        />
        <SkillTag
          label="Wants to Learn"
          skill={currentUser.wantsToLearn}
          type="purple"
        />
      </div>

      <div className="matches">
        <h2>Perfect Skill Matches</h2>
        <div className="cards">
          {perfectMatches.map((u, i) => (
            <UserCard key={i} user={u} isLoggedIn={!!user} />
          ))}
        </div>

        <h2 style={{ marginTop: "40px" }}>Other Relevant Matches</h2>
        <div className="cards">
          {partialMatches.map((u, i) => (
            <UserCard key={i} user={u} isLoggedIn={!!user} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
