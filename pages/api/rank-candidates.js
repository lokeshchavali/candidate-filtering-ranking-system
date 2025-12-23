function parseJobDescription(text) {
  const skillPool = ["React", "JavaScript", "Node.js", "Next.js"];

  const lowerText = text.toLowerCase();

  const requiredSkills = skillPool.filter(skill =>
    lowerText.includes(skill.toLowerCase())
  );

  return {
    requiredSkills: requiredSkills.length > 0 ? requiredSkills : ["React"],
    preferredSkills: ["Node.js", "Next.js"],
    minExperience: 2,
    location: "Bangalore",
    salaryBudget: 10
  };
}

function getRejectionReason(candidate, filters) {
  if (candidate.experience < filters.minExperience) {
    return "Insufficient experience";
  }

  if (filters.location && candidate.location !== filters.location) {
    return "Location mismatch";
  }

  if (
    filters.salaryBudget &&
    candidate.salaryExpectation > filters.salaryBudget
  ) {
    return "Salary expectation too high";
  }

  return null;
}

function skillScore(candidateSkills, targetSkills) {
  if (!targetSkills || targetSkills.length === 0) return 0;

  const matched = targetSkills.filter(skill =>
    candidateSkills.includes(skill)
  );

  return matched.length / targetSkills.length;
}

function calculateScore(candidate, jobDescription) {
  const requiredScore = skillScore(
    candidate.skills,
    jobDescription.requiredSkills
  );

  const preferredScore = skillScore(
    candidate.skills,
    jobDescription.preferredSkills
  );

  const experienceScore = Math.min(
    candidate.experience / jobDescription.minExperience,
    1
  );

  return Number(
    (
      0.5 * requiredScore +
      0.2 * preferredScore +
      0.3 * experienceScore
    ).toFixed(2)
  );
}

export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Only POST allowed" });
  }

  const { jobText, filters, candidates } = req.body;

  const jobDescription = parseJobDescription(jobText || "");

  const acceptedCandidates = [];
  const rejectedCandidates = [];

  candidates.forEach(candidate => {
    const rejectionReason = getRejectionReason(candidate, filters);

    if (rejectionReason) {
      rejectedCandidates.push({
        ...candidate,
        rejectionReason
      });
    } else {
      acceptedCandidates.push({
        ...candidate,
        score: calculateScore(candidate, jobDescription),
        matchedSkills: candidate.skills.filter(skill =>
          jobDescription.requiredSkills.includes(skill)
        ),
        missingSkills: jobDescription.requiredSkills.filter(
          skill => !candidate.skills.includes(skill)
        ),
        experienceFit:
          candidate.experience >= jobDescription.minExperience
      });
    }
  });

  acceptedCandidates.sort((a, b) => b.score - a.score);

  res.status(200).json({
    acceptedCandidates,
    rejectedCandidates
  });
}
