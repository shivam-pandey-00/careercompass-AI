const name = document.getElementById("name");
const interests = document.getElementById("interests");
const strengths = document.getElementById("strengths");
const constraints = document.getElementById("constraints");
const goal = document.getElementById("goal");
const startBtn = document.getElementById("startBtn");
const assessment = document.getElementById("assessment");
const generateBtn = document.getElementById("generateBtn");
const results = document.getElementById("results");
const careerCards = document.getElementById("careerCards");
const API_KEY =
  "YOUR_API_KEY_HERE"; // Replace with your actual API key

startBtn.addEventListener("click", () => {
  assessment.scrollIntoView({
    behavior: "smooth",
  });
});

generateBtn.addEventListener("click", async () => {
  results.classList.remove("hidden");

  results.scrollIntoView({
    behavior: "smooth",
  });
  const prompt = `
You are an expert career counselor.

Name: ${name.value}

Interests: ${interests.value}

Strengths: ${strengths.value}

Constraints: ${constraints.value}

Goal: ${goal.value}

Suggest 3 suitable career paths.

For each career provide:

1. Career Name
2. Why it matches
3. Suitability Score out of 100

Keep response concise.
Format exactly like:

Career 1:
Why:
Score:

Career 2:
Why:
Score:

Career 3:
Why:
Score:
`;
  careerCards.innerHTML = `
<div class="career-card">
    <p>Analyzing your profile...</p>
</div>
`;
  try {
    const response = await fetch(
      "Paste the API endpoint here", // Replace with the actual API endpoint
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          model: "google/gemma-4-31b-it:free",

          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
        }),
      },
    );

    const data = await response.json();

    console.log(JSON.stringify(data, null, 2));

    if (data.error) {
      careerCards.innerHTML = `
<div class="career-card">
    <p>Error: ${data.error.message}</p>
</div>
`;
    } else {
      careerCards.innerHTML = `
<div class="career-card">
    <pre>${data.choices[0].message.content}</pre>
</div>
`;
    }
  } catch (error) {
    console.error(error);
  }
});
