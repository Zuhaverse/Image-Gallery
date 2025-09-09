$(document).ready(()=>{
  $(".img-box img").click(function(){
    const src = $(this).attr("src"); 
    $("#lightbox-img").attr("src", src);
    $("#lightbox").css("display","flex").hide().fadeIn();
  });

  $("#close, #lightbox").click((e)=>{
    if(e.target.id === "close" || e.target.id === "lightbox") {
      $("#lightbox").fadeOut();
    }
  });
});
