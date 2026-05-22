function sendFeedback(){

      const feedback =
        document.getElementById("feedback-input");

      const success =
        document.getElementById("success-box");

      if(feedback.value.trim() === ""){

        alert("Vui lòng nhập feedback");

        return;
      }

      success.style.display = "block";

      feedback.value = "";

      setTimeout(()=>{

        success.style.display = "none";

      },3000);
    }
