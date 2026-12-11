import bcrypt from "bcrypt";
import readline from "node:readline";

function askHidden(question) {
  return new Promise((resolve) => {
    const stdin = process.stdin;

    process.stdout.write(question);
    stdin.setRawMode(true);
    stdin.resume();

    let password = "";

    function onData(key) {
      const char = key.toString();

      if (char === "\u0003") {
        process.stdout.write("\nCancelled.\n");
        process.exit(1);
      }

      if (char === "\r" || char === "\n") {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.removeListener("data", onData);
        process.stdout.write("\n");
        resolve(password);
        return;
      }

      if (char === "\u007f" || char === "\b") {
        password = password.slice(0, -1);
        return;
      }

      password += char;
    }

    stdin.on("data", onData);
  });
}

async function generateHash() {
  try {
    const password = await askHidden("Enter admin password: ");

    if (!password.trim()) {
      throw new Error("Password cannot be empty.");
    }

    const hash = await bcrypt.hash(password, 12);

    console.log("\nGenerated bcrypt hash:\n");
    console.log(hash);
  } catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
  }
}

generateHash();
