$(() => {
  const navigation = [
    {
      id: 1, text: 'Inbox', icon: 'message', path: 'inbox',
    },
    {
      id: 2, text: 'Sent Mail', icon: 'check', path: 'sent-mail',
    },
    {
      id: 3, text: 'Trash', icon: 'trash', path: 'trash',
    },
    {
      id: 4, text: 'Spam', icon: 'mention', path: 'spam',
    },
  ];

  function loadView(path) {
    $('#view').load(`./pages/${path}.html`);
  }

  const drawer = $('#drawer').dxDrawer({
    height: 250,
    minSize: 37,
    revealMode: 'expand',
    openedStateMode: 'overlap',
    opened: false,
    template() {
      return $('<div>').dxList({
        items: navigation,
        width: 200,
        selectionMode: 'single',
        onSelectionChanged(e) {
          loadView(e.addedItems[0].path);
          drawer.hide();
        },
      });
    },
  }).dxDrawer('instance');

  $('#toolbar').dxToolbar({
    items: [{
      widget: 'dxButton',
      location: 'before',
      options: {
        icon: 'menu',
        stylingMode: 'text',
        onClick() {
          drawer.toggle();
        },
      },
    }],
  });

  loadView(navigation[0].path);
});
