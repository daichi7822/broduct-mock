window.onload = (e)=>{
	// 1, SortableJS
	const elem = document.getElementById("my_sortable");
	Sortable.create(elem, {
		animation: 150,
	});
}


let dataToSend = {};

// ドラッグ&ドロップの処理
const update = document.querySelector("#update_button");
update.addEventListener("click" , (e) => {
	const dragItem = document.querySelectorAll(".drag_item");
	e.preventDefault();
	for(i = 0; i < dragItem.length; i++){
		dragItem[i].setAttribute("id",`sort_num_${i}`);
		const sortName = dragItem[i].getAttribute("id");
		const sortNum = sortName.substring(9);
		const primaryId = dragItem[i].getAttribute("data-primaryId");
		dataToSend[i] = {
			sortNum:Number(sortNum) + 1,
			primaryId:Number(primaryId)
		}
		console.log(dataToSend[i])
	}
	console.log(dataToSend)

	// Ajaxリクエストを作成
	var xhr = new XMLHttpRequest();
	xhr.open("POST", "sortForAjax.php", true);
	xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");

	// レスポンスを受け取った際の処理
	xhr.onload = function () {
		if (xhr.status === 200) {
			// レスポンスを処理
			alert('並び順が確定しました。');
			window.location.href = "./read.php";
		} else {
			console.error("Request failed:", xhr.status);
		}
	};

	// データをJSON文字列に変換して送信
	xhr.send(JSON.stringify(dataToSend));
 })

const editButton = document.querySelector("#edit_button");
console.log(editButton)