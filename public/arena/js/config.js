
// Admin-configurable rules. Later, move these to a backend/admin panel.
export const CONFIG = {
  levelXp: 100,
  stages: {
    1: {
      name: "Beginner Arena",
      icon: "🌱",
      req: null
    },
    2: {
      name: "Intermediate Arena",
      icon: "⚡",
      req: {
        xp: 300,
        games: 8,
        acc: 70
      }
    },
    3: {
      name: "Elite Arena",
      icon: "👑",
      req: {
        xp: 1500,
        games: 30,
        acc: 80
      }
    }
  }
};
