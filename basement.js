const HeaderUp_Text = document.querySelector(".Header_Up p")
const HeaderUp_InfoPlus = document.querySelector(".Header_Up a")
const Authors = document.getElementById("Authors");
const ModuleWindow_Credits = document.getElementById("ModuleWindow_Credits")
const ModuleWindow_Cancel = document.querySelector(".Credits h1")
const Header_h1 = document.querySelector(".Header h1")
const Header_Job = document.querySelector(".Header h2")
const Mainter_h1 = document.querySelector(".Mainter h1")
const Creation = document.getElementById("Creation")
const Height = document.getElementById("Height")
const Result = document.getElementById("Result")
const Text_Mainter = document.getElementById("Text_Mainter")
const Block_Text_01 = document.getElementById("Block_Text_01")
const Block_Text_02 = document.getElementById("Block_Text_02")
const Examples_h1 = document.querySelector(".Examples h1")
const ModuleWindow_Examples = document.getElementById("ModuleWindow_Examples")
const ModuleWindow_Examples_h1 = document.querySelector(".ModuleWindow_Examples h1")
const Footer_h1 = document.querySelector(".Footer h1")
const Footer_h2 = document.querySelector(".Footer h2")
const Footer_h3 = document.querySelector(".Footer h3")
const Footer_h4 = document.querySelector(".Footer h4")
const Footer_h5 = document.querySelector(".Footer h5")

const Step_01 = document.getElementById("Step_01")
const Check_01 = document.getElementById("Check_01")
const Step_Text_01 = document.getElementById("Step_Text_01")
const Text_Plus_01 = document.getElementById("Text_Plus_01")

const Step_02 = document.getElementById("Step_02")
const Check_02 = document.getElementById("Check_02")
const Step_Text_02 = document.getElementById("Step_Text_02")
const Text_Plus_02 = document.getElementById("Text_Plus_02")

const Step_03 = document.getElementById("Step_03")
const Check_03 = document.getElementById("Check_03")
const Step_Text_03 = document.getElementById("Step_Text_03")
const Text_Plus_03 = document.getElementById("Text_Plus_03")

const Step_04 = document.getElementById("Step_04")
const Check_04 = document.getElementById("Check_04")
const Step_Text_04 = document.getElementById("Step_Text_04")
const Text_Plus_04 = document.getElementById("Text_Plus_04")

const Step_05 = document.getElementById("Step_05")
const Check_05 = document.getElementById("Check_05")
const Step_Text_05 = document.getElementById("Step_Text_05")
const Text_Plus_05 = document.getElementById("Text_Plus_05")

const Step_06 = document.getElementById("Step_06")
const Check_06 = document.getElementById("Check_06")
const Step_Text_06 = document.getElementById("Step_Text_06")
const Text_Plus_06 = document.getElementById("Text_Plus_06")

const Step_07 = document.getElementById("Step_07")
const Check_07 = document.getElementById("Check_07")
const Step_Text_07 = document.getElementById("Step_Text_07")
const Text_Plus_07 = document.getElementById("Text_Plus_07")

HeaderUp_Text.onmouseenter = () => {
    HeaderUp_InfoPlus.classList.add("visible")
}

HeaderUp_Text.onmouseleave = () => {
    HeaderUp_InfoPlus.classList.remove("visible")
}

Authors.onclick = () => {
    console.log(123)
    ModuleWindow_Credits.classList.add("visible")
}

ModuleWindow_Cancel.onclick = () => {
    console.log("ЗАКРЫТЬ!!!")
    ModuleWindow_Credits.classList.remove("visible")
}

Creation.onmouseenter = () => {
    Text_Mainter.innerHTML = "Я очееeeeeeeeeeeнь творческий человек, хочу вкладывать эмоции в свою работу."
    Text_Mainter.classList.add("visible")
}

Creation.onmouseleave = () => {
    Text_Mainter.classList.remove("visible")
}

Height.onmouseenter = () => {
    Text_Mainter.innerHTML = "Работая на данной профессии, можно развить в себе чувство вкуса и свой личный стиль."
    Text_Mainter.classList.add("visible")
}

Height.onmouseleave = () => {
    Text_Mainter.classList.remove("visible")
}

Result.onmouseenter = () => {
    Text_Mainter.innerHTML = "Итоговый проект видно не вооружённым взглядом: ты понимаешь, что не зря потратил столько времени на него."
    Text_Mainter.classList.add("visible")
}

Result.onmouseleave = () => {
    Text_Mainter.classList.remove("visible")
}

Examples_h1.onclick = () => {
    ModuleWindow_Examples.classList.add("visible")
}

ModuleWindow_Examples_h1.onclick = () => {
    ModuleWindow_Examples.classList.remove("visible")
}

Check_01.onclick = () => {
    Check_01.src = "Check_Box_Done.png"
    Step_02.classList.add("visible")
}

Check_02.onclick = () => {
    Check_02.src = "Check_Box_Done.png"
    Step_03.classList.add("visible")
}

Check_02.onclick = () => {
    Check_02.src = "Check_Box_Done.png"
    Step_03.classList.add("visible")
}

Check_03.onclick = () => {
    Check_03.src = "Check_Box_Done.png"
    Step_04.classList.add("visible")
}

Check_04.onclick = () => {
    Check_04.src = "Check_Box_Done.png"
    Step_05.classList.add("visible")
}

Check_05.onclick = () => {
    Check_05.src = "Check_Box_Done.png"
    Step_06.classList.add("visible")
}

Check_06.onclick = () => {
    Check_06.src = "Check_Box_Done.png"
    Step_07.classList.add("visible")
}

Check_07.onclick = () => {
    Check_07.src = "Check_Box_Done.png"
    window.confirm("Вы стали арт-директором! Ура!")
}

Step_Text_01.onmouseenter = () => {
    Text_Plus_01.classList.add("visible")
}

Step_Text_01.onmouseleave = () => {
    Text_Plus_01.classList.remove("visible")
}

Step_Text_02.onmouseenter = () => {
    Text_Plus_02.classList.add("visible")
}

Step_Text_02.onmouseleave = () => {
    Text_Plus_02.classList.remove("visible")
}

Step_Text_03.onmouseenter = () => {
    Text_Plus_03.classList.add("visible")
}

Step_Text_03.onmouseleave = () => {
    Text_Plus_03.classList.remove("visible")
}

Step_Text_04.onmouseenter = () => {
    Text_Plus_04.classList.add("visible")
}

Step_Text_04.onmouseleave = () => {
    Text_Plus_04.classList.remove("visible")
}

Step_Text_05.onmouseenter = () => {
    Text_Plus_05.classList.add("visible")
}

Step_Text_05.onmouseleave = () => {
    Text_Plus_05.classList.remove("visible")
}

Step_Text_06.onmouseenter = () => {
    Text_Plus_06.classList.add("visible")
}

Step_Text_06.onmouseleave = () => {
    Text_Plus_06.classList.remove("visible")
}

Step_Text_07.onmouseenter = () => {
    Text_Plus_07.classList.add("visible")
}

Step_Text_07.onmouseleave = () => {
    Text_Plus_07.classList.remove("visible")
}

Footer_h1.onmouseenter = () => {
    Footer_h2.classList.add("visible")
}

Footer_h2.onmouseenter = () => {
    Footer_h3.classList.add("visible")
}

Footer_h3.onmouseenter = () => {
    Footer_h4.classList.add("visible")
}

Footer_h4.onmouseenter = () => {
    Footer_h5.classList.add("visible")
}


setInterval(() => {
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = document.documentElement.clientHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrolled = Math.round((scrollTop / (scrollHeight - clientHeight)) * 100);

    console.log(scrolled);

    if(scrolled >= 0 && scrolled < 20) {
        document.title = "???"
        Header_Job.classList.add("visible")
    }

    if(scrolled >= 15) {
        Creation.classList.add("visible")
        Height.classList.add("visible")
        Result.classList.add("visible")
        Mainter_h1.classList.add("visible")
        setTimeout(() => {
            Creation.classList.add("animated")
            Height.classList.add("animated")
            Result.classList.add("animated")
        }, 600)
    }

    if(scrolled >= 20 && scrolled < 50) {
        document.title = "Арт"
    }

    if(scrolled >= 50 && scrolled < 80) {
        document.title = "-"
    }

    if(scrolled >= 40) {
        Block_Text_01.classList.add("visible")
        Block_Text_02.classList.add("visible")
    }

    if(scrolled >= 80) {
        document.title = "Директор."
    }

}, 100)
