const byId = id => document.getElementById(id);
const form = byId("request-form");
const summary = byId("summary");
const content = byId("content");
const statusLine = byId("form-status");

form.addEventListener("input", () => {
  summary.hidden = true;
  content.textContent = "";
  statusLine.textContent = "";
});
form.addEventListener("submit", event => {
  event.preventDefault();
  const brief = byId("brief").value.trim();
  if (brief.length < 8) {
    statusLine.textContent = "اكتب وصفًا من ثمانية أحرف على الأقل.";
    statusLine.focus();
    return;
  }
  const name = byId("name").value.trim();
  const mail = byId("email").value.trim();
  content.textContent = [
    "ملخّص المشروع",
    byId("project-type").value,
    name && "الاسم — " + name,
    mail && "البريد — " + mail,
    "وصف المشروع",
    brief
  ].filter(Boolean).join("\n\n");
  summary.hidden = false;
  statusLine.textContent = "الملخّص جاهز للمراجعة. لم تُرسل أي بيانات.";
  statusLine.focus();
});
byId("download").addEventListener("click", () => {
  if (summary.hidden || !content.textContent) return;
  const link = document.createElement("a");
  const file = new Blob(["\uFEFF", content.textContent], { type: "text/plain;charset=utf-8" });
  link.href = URL.createObjectURL(file);
  link.download = "project-brief.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});
