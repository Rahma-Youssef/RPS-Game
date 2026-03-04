const gameContainer = document.querySelector(".container"),
  userResult = document.querySelector(".user-result img"),
  cpuResult = document.querySelector(".cpu-result img"),
  result = document.querySelector(".result p"),
  optionImages = document.querySelectorAll(".option-image");

// console.log(gameContainer , userResult , cpuResult ,optionImages ,result );

optionImages.forEach((image, index) => {
  image.addEventListener("click", (e) => {
    userResult.src = cpuResult.src = "./images/rock.png";
    result.textContent = "wait...";

    optionImages.forEach((img, i) => {
      img.classList.toggle("active", i === index);
    });

    gameContainer.classList.add("start");

    let time = setTimeout(() => {
      gameContainer.classList.remove("start");
      let imageSrc = e.target.querySelector("img").src;

      userResult.src = imageSrc;

      let randomNumber = Math.floor(Math.random() * 3);

      let cpuImageSrc = [
        "./images/rock.png",
        "./images/paper.png",
        "./images/scissors.png",
      ];

      cpuResult.src = cpuImageSrc[randomNumber];

      let cpuValue = ["R", "P", "S"][randomNumber];
      let userValue = ["R", "P", "S"][index];

      let outcomes = {
        RS: "You Win",
        RP: "You Lose",
        PR: "You Win",
        PS: "You Lose",
        SP: "You Win",
        SR: "You Lose",
      };

      let outComesValue = outcomes[userValue + cpuValue];
      
      result.textContent = userValue === cpuValue ? "Tie" : outComesValue;
    }, 2500);
  });
});
