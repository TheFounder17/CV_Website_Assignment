function SwitchViewer(button, showModel){
    const td = button.closest("td");

    const image = td.querySelector(".project-image-source");
    const viewer = td.querySelector(".project-viewer");

    image.style.display = showModel ? "none" : "block";
    viewer.style.display = showModel ? "block" : "none"

     if (showModel && !viewer.hasAttribute("src")) {
        viewer.src = viewer.dataset.src;
    }
}