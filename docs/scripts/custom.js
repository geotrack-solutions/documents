// Asegurarse de que el array exista
window.$docsify = window.$docsify || {};
window.$docsify.plugins = window.$docsify.plugins || [];

// Plugin para resaltar código con Highlight.js
window.$docsify.plugins.push(function(hook) {
  hook.doneEach(function() {
    document.querySelectorAll('pre code').forEach((block) => {
      hljs.highlightElement(block);
    });
  });
});

// Plugin para insertar logo arriba del sidebar
window.$docsify.plugins.push(function(hook) {
  hook.doneEach(function() {
    var sidebar = document.querySelector('.sidebar');
    if (sidebar && !sidebar.querySelector('.custom-logo')) {
      var logo = document.createElement('div');
      logo.className = 'custom-logo';
      logo.innerHTML = `
        <a href="#/README">
          <img src="assets/banner.svg" alt="Logo" style="width:150px; margin:15px auto; display:block; cursor:pointer;">
        </a>
      `;
      sidebar.insertBefore(logo, sidebar.firstChild);
    }
  });
});



// Footer personalizado
window.$docsify.plugins.push(function(hook, vm) {
  hook.afterEach(function(html) {
    const footerHTML = `
      <hr class="footer-separator">
      <div class="custom-footer">
        <div>© 2026 Geotrack Solutions International, SRL</div>
        <div>ForceSOS ™</div>
        <div>Versión del documento: 1.12</div>
      </div>
    `;
    return html + footerHTML;
  });
});
 
 

//Modo oscuro
window.$docsify.plugins = [].concat(function (hook, vm) {
  hook.doneEach(function () {
    const nav = document.querySelector('.app-nav');

    if (nav && !document.querySelector('#dark-mode-toggle')) {
      const btn = document.createElement('button');
      btn.id = 'dark-mode-toggle';
      btn.textContent = '🌙';
      btn.style.marginLeft = '10px';
      btn.style.cursor = 'pointer';
      btn.style.border = 'none';
      btn.style.background = 'transparent';
      btn.style.fontSize = '18px';

      btn.onclick = () => {
        document.body.classList.toggle('dark-mode');
        btn.textContent = document.body.classList.contains('dark-mode') ? '🔅' : '🌙';
      };

      nav.appendChild(btn);
    }
  });
}, window.$docsify.plugins || []);

window.$docsify.plugins.push(function (hook) {
  hook.doneEach(function () {
    document.querySelectorAll('.api-examples').forEach(function (group, groupIndex) {
      if (group.querySelector('[role="tablist"]')) return;

      const examples = Array.from(group.querySelectorAll(':scope > details'));
      if (!examples.length) return;

      const tablist = document.createElement('div');
      tablist.className = 'api-examples__tabs';
      tablist.setAttribute('role', 'tablist');
      tablist.setAttribute('aria-label', 'Lenguaje del ejemplo');

      const panels = [];
      const tabs = examples.map(function (example, index) {
        const id = 'api-example-' + groupIndex + '-' + index;
        const summary = example.querySelector('summary');
        const tab = document.createElement('button');
        tab.type = 'button';
        tab.id = id + '-tab';
        tab.textContent = summary.textContent;
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-controls', id);

        const panel = document.createElement('div');
        panel.id = id;
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tab.id);
        panel.tabIndex = 0;
        summary.remove();
        panel.append(...example.childNodes);
        example.replaceWith(panel);
        panels.push(panel);
        tablist.append(tab);
        return tab;
      });

      const actions = document.createElement('div');
      actions.className = 'api-examples__actions';
      const copyButton = document.createElement('button');
      copyButton.type = 'button';
      copyButton.setAttribute('aria-label', 'Copiar código');
      copyButton.title = 'Copiar código';
      const copyIcon = document.createElement('span');
      copyIcon.className = 'api-examples__copy-icon';
      copyIcon.setAttribute('aria-hidden', 'true');
      copyButton.append(copyIcon);
      const copyStatus = document.createElement('span');
      copyStatus.setAttribute('role', 'status');
      actions.append(copyStatus, copyButton);

      copyButton.addEventListener('click', async function () {
        const panel = panels.find(function (candidate) {
          return !candidate.hidden;
        });
        const code = panel.querySelector('pre code');
        copyStatus.textContent = '';

        try {
          await navigator.clipboard.writeText(code.textContent);
        } catch {
          if (!panel.hidden) {
            copyStatus.textContent = 'No se pudo copiar. Seleccione el código y cópielo manualmente.';
          }
        }
      });

      function selectTab(index, focus) {
        copyStatus.textContent = '';
        tabs.forEach(function (tab, position) {
          const selected = index === position;
          tab.setAttribute('aria-selected', String(selected));
          tab.tabIndex = selected ? 0 : -1;
          panels[position].hidden = !selected;
        });
        if (focus) tabs[index].focus();
      }

      tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () {
          selectTab(index, false);
        });
        tab.addEventListener('keydown', function (event) {
          const destinations = {
            ArrowLeft: (index + tabs.length - 1) % tabs.length,
            ArrowRight: (index + 1) % tabs.length,
            Home: 0,
            End: tabs.length - 1
          };
          const destination = destinations[event.key];
          if (!Number.isInteger(destination)) return;
          event.preventDefault();
          selectTab(destination, true);
        });
      });

      const codeFrame = document.createElement('div');
      codeFrame.className = 'api-examples__code';
      codeFrame.append(actions, ...panels);
      group.prepend(tablist, codeFrame);
      selectTab(0, false);
    });
  });
});
