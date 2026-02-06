export const matchSkills = (currentUser, users) => {
  return users
    .map((user) => {
      let score = 0;

      if (user.canTeach === currentUser.wantsToLearn) score += 50;
      if (user.wantsToLearn === currentUser.canTeach) score += 50;

      return { ...user, score };
    })
    .filter((user) => user.score > 0)
    .sort((a, b) => b.score - a.score);
};
