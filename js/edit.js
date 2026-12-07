document.addEventListener("DOMContentLoaded" , () => {
  const form = document.querySelector("#form");
  console.log(form)
  
  form.addEventListener("submit" , (e) => {
    const statusSelectBox = document.querySelector(".status_select_box");
    const statusVal = statusSelectBox.value;
    if(statusVal == "削除") {
      e.preventDefault();
      const deleteConfirm = confirm("本当に削除しますか？");
      if(deleteConfirm) {
        form.submit();
      }
    }
  })
});