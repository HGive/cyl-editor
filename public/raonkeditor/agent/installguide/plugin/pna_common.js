(function () {
    window.onload = function () {
        var tabs = document.querySelectorAll(".tab-link");
        var contents = document.querySelectorAll(".tab-content");

        for (var i = 0; i < tabs.length; i++) {
            var tab = tabs[i];
            tab.onclick = function () {
                var tabsContainer = this.parentNode;
                for (var j = 0; j < tabsContainer.childNodes.length; j++) {
                    var oneNode = tabsContainer.childNodes[j];
                    G_UTIL.removeClass(oneNode, 'active');
                }

                var targetContentID = this.getAttribute("data-tab");
                var targetNode = document.getElementById(targetContentID);
                var contentContainer = targetNode.parentNode;
                for (var i = 0; i < contentContainer.childNodes.length; i++) {
                    var oneNode = contentContainer.childNodes[i];
                    if (oneNode.nodeType == 1 && G_UTIL.hasClass(oneNode, 'tab-content')) {
                        G_UTIL.removeClass(oneNode, 'active');
                    }
                }

                G_UTIL.addClass(this, 'active');
                G_UTIL.addClass(targetNode, 'active');
            };
        }
    }

    window.G_UTIL = {
        addClass: function (element, _className) {
            try {
                if (element.classList) {
                    if (!element.classList.contains(_className)) {
                        element.classList.add(_className);
                    }
                } else {
                    var classList = element.className.split(' ');
                    var _tempClass = ',' + classList.join(',') + ',';
                    if (_tempClass.indexOf(',' + _className + ',') < 0) {
                        classList.push(_className);
                        element.className = classList.join(' ');
                    }
                }
            } catch (ex) {
                typeof (RAONWIZDLW) != 'undefined' && RAONWIZDLW && RAONWIZDLW();
            }
        },

        removeClass: function (element, _className) {
            try {
                if (element.classList) {
                    if (element.classList.contains(_className)) {
                        element.classList.remove(_className);

                        if (element.classList.length == 0) {
                            element.removeAttribute('class');
                        }
                    }
                } else {
                    var classList = element.className.split(' ');
                    var _tempClass = ',' + classList.join(',') + ',';
                    if (_tempClass.indexOf(',' + _className + ',') > -1) {
                        var classListLen = classList.length;
                        for (var i = classListLen - 1; i >= 0; i--) {
                            if (classList[i] == _className) {
                                classList.splice(i, 1);
                            }
                        }

                        if (classList.length == 0) {
                            element.removeAttribute('class');
                        } else {
                            element.className = classList.join(' ');
                        }
                    }
                }
            } catch (ex) {
                typeof (RAONWIZDLW) != 'undefined' && RAONWIZDLW && RAONWIZDLW();
            }
        },
        hasClass: function (element, _className) {
            var rtnValue = false;
            if (element.classList) {
                if (element.classList.contains(_className)) {
                    rtnValue = true;
                }
            } else {
                var classList = element.className.split(' ');
                var _tempClass = ',' + classList.join(',') + ',';
                if (_tempClass.indexOf(',' + _className + ',') > -1) {
                    rtnValue = true;
                }
            }
            return rtnValue;
        }
    };
})();