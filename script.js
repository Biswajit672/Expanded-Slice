const slices = document.querySelectorAll(".slice");
console.log(slices)
slices.forEach((slice)=>{
    slice.addEventListener("mouseenter", () => {
        slices.forEach((e) => e.classList.remove("active"));
        slice.classList.add("active");
    });
});