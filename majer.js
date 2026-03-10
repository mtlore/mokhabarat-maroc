// إعداد Firebase (يجب أن يكون هذا الجزء في ملف JS أو داخل <script> في HTML قبل أي استخدام لـ db)
const firebaseConfig = {
  apiKey: "ضع هنا API_KEY",
  authDomain: "ضع هنا PROJECT.firebaseapp.com",
  databaseURL: "ضع هنا رابط قاعدة البيانات",
  projectId: "ضع هنا PROJECT_ID",
  storageBucket: "ضع هنا STORAGE_BUCKET",
  messagingSenderId: "ضع هنا MESSAGING_SENDER_ID",
  appId: "ضع هنا APP_ID"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// اختيار مكان عرض الأخبار
let newsContainer = document.getElementById("news-container");

// عرض الأخبار مباشرة
db.ref('news').on('value', snapshot => {
  const news = snapshot.val() ? Object.values(snapshot.val()) : [];
  newsContainer.innerHTML = "";
  news.forEach((n, index) => {
    let div = document.createElement("div");
    div.className = "news";
    div.innerHTML = `
      <h3>${n.title}</h3>
      <p>${n.content}</p>
      <button onclick="deleteNews('${Object.keys(snapshot.val())[index]}')">حذف</button>
    `;
    newsContainer.appendChild(div);
  });
});

// دالة إضافة خبر جديد
function addNews() {
  let title = document.getElementById("title").value;
  let content = document.getElementById("content").value;

  if (title && content) {
    db.ref('news').push({ title, content });
    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
  } else {
    alert("اكتب عنوان ومحتوى الخبر!");
  }
}

// دالة حذف خبر
function deleteNews(key) {
  db.ref('news/' + key).remove();
}