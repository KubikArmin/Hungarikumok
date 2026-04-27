function addEvent(obj, type, fn) {
  if (obj.attachEvent) {
    obj['e' + type + fn] = fn;
    obj[type + fn] = function () {
      obj['e' + type + fn](window.event);
    };
    obj.attachEvent('on' + type, obj[type + fn]);
  } else obj.addEventListener(type, fn, false);
}

function setCookie(name, value, days) {
  var expires = "";
  if (days) {
    var date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + value + "; path=/" + expires;
}

function getCookie(name) {
  var nameEQ = name + "=";
  var ca = document.cookie.split(";");
  for (var i = 0; i < ca.length; i++) {
    var c = ca[i];
    while (c.charAt(0) == " ") c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
  }
  return null;
}

function switchStyles() {
  var selectedOption = this.options[this.selectedIndex];
  var className = selectedOption.value;
  document.body.className = className;
  setCookie("selectedStyle", className, 30);
}

window.onload = function () {
  var savedStyle = getCookie("selectedStyle");
  if (savedStyle) {
    document.body.className = savedStyle;
    var styleSwitcher = document.getElementById("styleSwitcher");
    if (styleSwitcher) {
      for (var i = 0; i < styleSwitcher.options.length; i++) {
        if (styleSwitcher.options[i].value === savedStyle) {
          styleSwitcher.selectedIndex = i;
          break;
        }
      }
    }
  }
};

var styleSwitcher = document.getElementById("styleSwitcher");
if (styleSwitcher) {
  addEvent(styleSwitcher, "change", switchStyles);
}
