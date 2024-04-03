import * as React from 'react';
import anime from 'animejs';

const filePath = process.env.REACT_APP_FILEPATH;

export const TAB_MAX_WIDTH = 156;
export const TAB_MIN_WIDTH = 40;
export const TAB_PINNED_WIDTH = 40;
export const TAB_ANIMATION_DURATION = 200;
export const TABS_PADDING = 2;

export const animateTab = (
  property: 'translateX' | 'width' | 'left',
  value: number,
  domElement: any,
  animation: boolean,
) => {
  if (animation) {
    anime({
      targets: domElement,
      [property]: value,
      duration: TAB_ANIMATION_DURATION,
      easing: 'easeOutCirc',
    });
  } else {
    anime.set(domElement, {
      [property]: value,
    });
  }
};

export class ITab {
  public id: any = -1;

  public addressbarFocused = false;
  public addressbarSelectionRange = [0, 0];

  public width = 0;
  public left = 0;

  public lastUrl = '';
  public isClosing = false;
  public ref = React.createRef<HTMLDivElement>();

  public removeTimeout: any;

  public marginLeft = 0;

  // Observable

  public isDragging = false;

  public isPinned = false;

  public isMuted = false;

  public isPlaying = false;

  public title = 'New tab';

  public closable = true

  public content = undefined

  public loading = true;

  public favicon = '';

  public tabGroupId = -1;

  public addressbarValue: string | null = null;

  public url = '';

  public blockedAds = 0;

  public hasCredentials = false;

  // Computed
  public isSelected() {
    // return store.tabs.selectedTabId === this.id;
  }

  public isHovered() {
    // return store.tabs.hoveredTabId === this.id;
  }

  public isExpanded() {
    // return this.isHovered || this.isSelected || !store.tabs.scrollable;
  }

  public isIconSet() {
    return this.favicon !== '' || this.loading;
  }

  public constructor(
    { active, pinned, logo, title, closable, content },
    id: any,
  ) {
    const showLogo = /^http/.test(logo) ?
      logo :
        logo ? filePath + logo : '';
    // this.url = url;
    this.id = id;
    this.title = title
    this.isPinned = pinned || null;
    this.favicon = showLogo;
    this.closable = closable;
    this.content = content;

    // if (NEWTAB_URL.startsWith(url)) {
    //   this.addressbarFocused = true;
    // }

    if (active) {
      requestAnimationFrame(() => {
        this.select();
      });
    }

    if (process.env.ENABLE_EXTENSIONS) {
      // const { defaultBrowserActions } = store.extensions;

      // for (const item of defaultBrowserActions) {
      //   store.extensions.addBrowserActionToTab(this.id, item);
      // }
    }
  }

  public async updateData() {
    // if (!store.isIncognito) {
    //   await store.startupTabs.addStartupTabItem({
    //     id: this.id,
    //     windowId: store.windowId,
    //     url: this.url,
    //     favicon: this.favicon,
    //     pinned: !!this.isPinned,
    //     title: this.title,
    //     isUserDefined: false,
    //     order: store.tabs.list.indexOf(this),
    //   });
    // }
  }

  public tabGroup() {
    // return store.tabGroups.getGroupById(this.tabGroupId);
  }

  public async select() {
    if (!this.isClosing) {
      // store.tabs.selectedTabId = this.id;

      // ipcRenderer.send(`browserview-show-${store.windowId}`);

      const focused = this.addressbarFocused;

      // await ipcRenderer.invoke(
      //   `view-select-${store.windowId}`,
      //   this.id,
      //   !this.addressbarFocused,
      // );

      if (focused) {
        // store.inputRef.focus();
        // store.inputRef.setSelectionRange(
        //   this.addressbarSelectionRange[0],
        //   this.addressbarSelectionRange[1],
        // );
      }
    }
  }

  public getWidth(containerWidth: number, tabs: ITab[], leftMargins) {
    if (this.isPinned) return TAB_PINNED_WIDTH;

    // if (containerWidth === null) {
    //   containerWidth = store.tabs.containerWidth;
    // }

    // if (tabs === null) {
    //   tabs = store.tabs.list.filter((x) => !x.isClosing);
    // }

    const pinnedTabs = tabs.filter((x) => x.isPinned).length;

    const realTabsLength = tabs.length - pinnedTabs;

    const width =
      (containerWidth - pinnedTabs * (TAB_PINNED_WIDTH + TABS_PADDING)) /
        realTabsLength -
      TABS_PADDING -
      leftMargins / realTabsLength;

    if (width > TAB_MAX_WIDTH) {
      return TAB_MAX_WIDTH;
    }
    if (width < TAB_MIN_WIDTH) {
      return TAB_MIN_WIDTH;
    }

    return width;
  }

  public getLeft(calcNewLeft = false) {
    // const tabs = store.tabs.list.filter((x) => !x.isClosing).slice();

    // const index = tabs.indexOf(this);

    // let left = 0;

    // if (calcNewLeft) store.tabs.calculateTabMargins();

    // for (let i = 0; i < index; i++) {
    //   left +=
    //     (calcNewLeft ? tabs[i].getWidth() : tabs[i].width) +
    //     TABS_PADDING +
    //     tabs[i].marginLeft;
    // }

    // return left + this.marginLeft;
  }

  public removeFromGroup() {
    // if (!this.tabGroup) return;

    // if (this.tabGroup.tabs.length === 1) {
    //   store.tabGroups.list = store.tabGroups.list.filter(
    //     (x) => x.id !== this.tabGroupId,
    //   );
    // }

    // this.tabGroupId = -1;
    // store.tabs.updateTabsBounds(true);
  }

  public setLeft(left: number, animation: boolean) {
    if (this.ref.current) {
      animateTab('translateX', left, this.ref.current, animation);
      this.left = left;
    }
  }

  public setWidth(width: number, animation: boolean) {
    console.log(this.ref.current, "this.ref.current", width)
    if (this.ref.current) {
      animateTab('width', width, this.ref.current, animation);
      this.width = width;
    }
  }

  public close() {
    // store.tabs.closedUrl = this.url;
    // store.tabs.canShowPreview = false;
    // ipcRenderer.send(`hide-tab-preview-${store.windowId}`);

    // const selected = store.tabs.selectedTabId === this.id;

    // store.startupTabs.removeStartupTabItem(this.id);

    // ipcRenderer.send(`view-destroy-${store.windowId}`, this.id);

    // const notClosingTabs = store.tabs.list.filter((x) => !x.isClosing);
    // let index = notClosingTabs.indexOf(this);

    // if (notClosingTabs.length === 1) {
    //   // closeWindow();
    // }

    // this.isClosing = true;
    // if (notClosingTabs.length - 1 === index) {
    //   const previousTab = store.tabs.list[index - 1];
    //   if (previousTab) {
    //     this.setLeft(previousTab.getLeft(true) + this.getWidth(), true);
    //   }
    //   store.tabs.updateTabsBounds(true);
    // } else {
    //   store.tabs.removedTabs++;
    // }

    // this.removeFromGroup();

    // this.setWidth(0, true);
    // store.tabs.setTabsLefts(true);
    // store.tabs.setTabGroupsLefts(true);

    // if (selected) {
    //   index = store.tabs.list.indexOf(this);

    //   if (
    //     index + 1 < store.tabs.list.length &&
    //     !store.tabs.list[index + 1].isClosing &&
    //     !store.tabs.scrollable
    //   ) {
    //     const nextTab = store.tabs.list[index + 1];
    //     nextTab.select();
    //   } else if (index - 1 >= 0 && !store.tabs.list[index - 1].isClosing) {
    //     const prevTab = store.tabs.list[index - 1];
    //     prevTab.select();
    //   }
    // }

    // this.removeTimeout = setTimeout(() => {
    //   store.tabs.removeTab(this.id);
    // }, TAB_ANIMATION_DURATION);
  }

  // public callViewMethod = (scope: string, ...args: any[]): Promise<any> => {
  //   return callViewMethod(this.id, scope, ...args);
  // };
}
