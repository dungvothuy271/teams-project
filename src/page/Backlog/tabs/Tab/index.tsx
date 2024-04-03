import React from 'react';

import { Preloader } from '../Preloader';
import {
  StyledTab,
  StyledContent,
  StyledIcon,
  StyledTitle,
  StyledClose,
  StyledAction,
  StyledPinAction,
  TabContainer,
  TabTitleHover
} from './style';
import { ICON_VOLUME_HIGH, ICON_VOLUME_OFF } from '../icon/icons';
import { COMPACT_TAB_MARGIN_TOP } from '../design';

const filePath = process.env.REACT_APP_FILEPATH;


type TabProps = { tab, stateObject, setCurrentVariate, openPlugin, removeCurrent }
let tabHoverHidden = false;

export default (props: TabProps) => {
  const { tab, stateObject, setCurrentVariate, openPlugin, removeCurrent } = props;
  const {
    hoverKey, setHoverKey, selectKey, setSelectKey, isLast, chosenIndex,
    index,
    list, setList, setSelectedTab, containerRef
  } = stateObject;
  const defaultColor = '#ECEBEF'

  const defaultHoverColor = '#fff'

  const defaultSelectedHoverColor = '#fcfcfc'

  const removeTab = (tab, e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setHoverKey(0);
    // (window as any).observerHover(null);
    // tab.close();
    const index = list.findIndex((item) => item.id === tab.id)

    let lastIndex = 0;
    list.forEach((pane, i) => {
      if (pane.id === selectKey) {
        lastIndex = i - 1;
      }
    });

    if (index !== -1) {
      list.splice(index, 1);
    }
    setList(list.concat([]));

    console.log(list, "listlistlist", index, selectKey, tab, lastIndex);


    if (tab.id === selectKey) {
      removeCurrent();
      // if (lastIndex > 0) {
        setSelectKey(list[lastIndex].id);
        list[lastIndex] && openPlugin(list[lastIndex]);
      // } else {
      //   setSelectKey(list[0].id)
      //   ipcRenderer.send("msg-trigger", {
      //     type: "removeAllPlugin",
      //   });
      // }
    }
  };

  const toggleMuteTab = (tab) => (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    // tab.isMuted ? store.tabs.unmuteTab(tab) : store.tabs.muteTab(tab);
  };

  const onCloseMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  const onVolumeMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  const onMouseDown = (tab) => (e: React.MouseEvent<HTMLDivElement>) => {
    tabHoverHidden = true;
    // (window as any).observerHover(null);
    const { pageX, button } = e;
    // console.log(button, "buttonbuttonbutton", openPlugin, pageX, tab);
    e.stopPropagation();
    if (button === 0) {
      setCurrentVariate({
        setIsDragging: true,
        setMouseStartX: pageX,
        setTabStartX: tab.left,
        setLastMouseX: 0,
        setLastScrollLeft: containerRef.current.scrollLeft
      });
      setSelectKey(tab.id);
      tab.isDragging = true;
      openPlugin(tab);
      setSelectedTab(tab)
    }
    // if (store.addressbarEditing) {
    //   store.inputRef.focus();
    // }

    // if (button === 0) {
    //   if (!tab.isSelected) {
    //     tab.select();
    //   } else {
    //     store.canOpenSearch = true;
    //   }

    //   store.tabs.lastMouseX = 0;
    //   store.tabs.isDragging = true;
    //   store.tabs.mouseStartX = pageX;
    //   store.tabs.tabStartX = tab.left;

    //   store.tabs.lastScrollLeft = store.tabs.containerRef.current.scrollLeft;
    // }

    // ipcRenderer.send(`hide-tab-preview-${store.windowId}`);
  };

  const onMouseUp = (tab) => (e: React.MouseEvent<HTMLDivElement>) => {
    tabHoverHidden = false
    // selectedTab.content = null
    // setSelectedTab(null)
  };

  const onContextMenu = (tab) => () => {
    // const tabGroups: ITabGroup[] = store.tabGroups
    //   .getGroups()
    //   .filter((t) => t.id !== tab.tabGroupId);

    // const menu = remoteMenu.buildFromTemplate([
    // //   {
    // //     label: 'New tab to the right',
    // //     click: () => {
    // //       store.tabs.addTab(
    // //         {
    // //           index: store.tabs.list.indexOf(store.tabs.selectedTab) + 1,
    // //         },
    // //         tab.tabGroupId,
    // //       );
    // //     },
    // //   },
    // //   {
    // //     label: 'Add to a new group',
    // //     visible: tabGroups.length === 0,
    // //     click: () => {
    // //       addTabToNewGroup(tab);
    // //     },
    // //   },
    // //   {
    // //     label: 'Add tab to group',
    // //     visible: tabGroups.length > 0,
    // //     submenu: tabGroupSubmenu(tab, tabGroups),
    // //   },
    // //   {
    // //     label: 'Remove from group',
    // //     visible: !!tab.tabGroup,
    // //     click: () => {
    // //       tab.removeFromGroup();
    // //     },
    // //   },
    // //   {
    // //     type: 'separator',
    // //   },
    //   {
    //     label: '重新加载',
    //     // accelerator: 'CmdOrCtrl+R',
    //     click: () => {
    //       console.log('reload')
    //       // ipcRenderer.send("msg-trigger", {
    //       //   type: "reloadPlugin",
    //       //   data: JSON.stringify({
    //       //     plugin: tab.content,
    //       //     type: 'reload',
    //       //   })
    //       // });
    //     },
    //   },
    // //   {
    // //     label: 'Duplicate',
    // //     click: () => {
    // //       store.tabs.addTab({ active: true, url: tab.url });
    // //     },
    // //   },
    // //   {
    // //     label: tab.isPinned ? 'Unpin tab' : 'Pin tab',
    // //     click: () => {
    // //       tab.isPinned ? store.tabs.unpinTab(tab) : store.tabs.pinTab(tab);
    // //     },
    // //   },
    // //   {
    // //     label: tab.isMuted ? 'Unmute tab' : 'Mute tab',
    // //     click: () => {
    // //       tab.isMuted ? store.tabs.unmuteTab(tab) : store.tabs.muteTab(tab);
    // //     },
    // //   },
    // //   {
    // //     type: 'separator',
    // //   },
    //   // {
    //   //   label: 'Close tab',
    //   //   accelerator: 'CmdOrCtrl+W',
    //   //   click: () => {
    //   //     // tab.close();
    //   //   },
    //   // },
    // //   {
    // //     label: 'Close other tabs',
    // //     click: () => {
    // //       for (const t of store.tabs.list) {
    // //         if (t !== tab) {
    // //           t.close();
    // //         }
    // //       }
    // //     },
    // //   },
    // //   {
    // //     label: 'Close tabs to the left',
    // //     click: () => {
    // //       for (let i = store.tabs.list.indexOf(tab) - 1; i >= 0; i--) {
    // //         store.tabs.list[i].close();
    // //       }
    // //     },
    // //   },
    // //   {
    // //     label: 'Close tabs to the right',
    // //     click: () => {
    // //       for (
    // //         let i = store.tabs.list.length - 1;
    // //         i > store.tabs.list.indexOf(tab);
    // //         i--
    // //       ) {
    // //         store.tabs.list[i].close();
    // //       }
    // //     },
    // //   },
    // //   {
    // //     type: 'separator',
    // //   },
    // //   {
    // //     label: 'Revert closed tab',
    // //     enabled: store.tabs.closedUrl !== '',
    // //     click: () => {
    // //       store.tabs.revertClosed();
    // //     },
    // //   },
    // ]);

    // menu.popup();
  };

  const addTabToNewGroup = (tab): void => {
    tab.removeFromGroup();
    // const tabGroup = store.tabGroups.addGroup();
    // tab.tabGroupId = tabGroup.id;
    // store.tabs.updateTabsBounds(true);
  };

  // const tabGroupSubmenu = (tab, tabGroups: ITabGroup[]): Menu => {
  //   return remote.Menu.buildFromTemplate([
  //     {
  //       label: 'New group',
  //       click: () => {
  //         addTabToNewGroup(tab);
  //       },
  //     },
  //     {
  //       type: 'separator',
  //     },
  //     ...tabGroups.map((tabGroup) => ({
  //       label: tabGroupLabel(tabGroup),
  //       icon: tabGroupIcon(tabGroup.color),
  //       click: () => {
  //         store.tabs.setTabToGroup(tab, tabGroup.id);
  //       },
  //     })),
  //   ]);
  // };

  // const tabGroupLabel = (tabGroup: ITabGroup): string => {
  //   const tabs = store.tabs.list.filter((x) => x.tabGroupId === tabGroup.id);
  //   const tabsLength = tabs.length;
  //   const tabTitle = tabs[0].title;

  //   let label =
  //     tabGroup.name ||
  //     `"${tabTitle.substr(0, 20)}${tabTitle.length > 20 ? '... ' : ''}"`;

  //   if (!tabGroup.name && tabsLength > 1) {
  //     label += ` and ${tabsLength - 1} other tabs`;
  //   }
  //   return label;
  // };

  // const tabGroupIcon = (color: string): nativeImage => {
  //   var canvas = document.createElement('canvas');
  //   var context = canvas.getContext('2d');
  //   canvas.width = canvas.height = 12;

  //   context.fillStyle = color;
  //   context.beginPath();
  //   context.ellipse(
  //     canvas.width / 2,
  //     canvas.height / 2,
  //     canvas.width / 2,
  //     canvas.height / 2,
  //     0,
  //     0,
  //     Math.PI * 2,
  //   );
  //   context.fill();
  //   return nativeImage.createFromDataURL(canvas.toDataURL());
  // };

  const Content = ({ tab }: { tab }) => {
    return (
      <StyledContent>
        {!tab.loading && tab.favicon !== '' && (
          <StyledIcon
            isIconSet={tab.favicon !== ''}
            style={{ backgroundImage: `url(${tab.favicon})` }}
          >
            <PinnedVolume tab={tab} />
          </StyledIcon>
        )}

        {/* {tab.loading && (
          <Preloader
            color={'red'}
            thickness={6}
            size={16}
            indeterminate
            style={{ minWidth: 16 }}
          />
        )} */}
        {/* {!tab.isPinned && ( */}
        {
          tab.favicon && <img src={tab.favicon || filePath + 'icon/apps/apps_default_tools.png'} style={{ height: 16, width: 16 }} />
        }
        <StyledTitle isIcon={tab.isIconSet} selected={tab.isSelected}>
          {tab.title}
        </StyledTitle>
        {/* )} */}
        <ExpandedVolume tab={tab} />
        {
          tab.closable && <Close tab={tab} />
        }
      </StyledContent>
    );
  };

  const ExpandedVolume = ({ tab }: { tab }) => {
    return (
      <StyledAction
        onMouseDown={onVolumeMouseDown}
        onClick={toggleMuteTab(tab)}
        visible={tab.isExpanded && !tab.isPinned && tab.isPlaying}
        icon={tab.isMuted ? ICON_VOLUME_OFF : ICON_VOLUME_HIGH}
      />
    );
  };

  const PinnedVolume = ({ tab }: { tab }) => {
    return (
      <StyledPinAction
        onMouseDown={onVolumeMouseDown}
        onClick={toggleMuteTab(tab)}
        visible={tab.isPinned && tab.isPlaying}
        icon={tab.isMuted ? ICON_VOLUME_OFF : ICON_VOLUME_HIGH}
      />
    );
  };

  const Close = ({ tab }: { tab }) => {
    return (
      <StyledClose
        onMouseDown={onCloseMouseDown}
        onClick={(e) => removeTab(tab, e)}
        visible={true}
      />
    );
  };

  const onClick = (tab) => (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button === 4) {
      // tab.close();
      return;
    }

    tab && tab.id && setSelectKey(tab.id);
    // if (store.isCompact && e.button === 0 && store.canOpenSearch) {
    //   store.inputRef.focus();
    //   store.canOpenSearch = false;
    // }
  };

  const onMouseEnter = (tab) => (e: React.MouseEvent<HTMLDivElement>) => {
    setHoverKey(tab.id);
    if (tabHoverHidden) {
      return
    }
    // (window as any).observerHover(tab);
    // if (!store.tabs.isDragging) {
    //   store.tabs.hoveredTabId = tab.id;
    // }

    // const { bottom, left } = tab.ref.current.getBoundingClientRect();

    // const x = left + 8;
    // const y = store.isCompact ? bottom - COMPACT_TAB_MARGIN_TOP : bottom;

    // if (store.tabs.canShowPreview && !store.tabs.isDragging) {
    //   ipcRenderer.send(`show-tab-preview-${store.windowId}`, {
    //     id: tab.id,
    //     x,
    //     y,
    //   });
    // }
  };

  const onMouseLeave = () => {
    setHoverKey(0);
    // (window as any).observerHover(null);
    // store.tabs.hoveredTabId = -1;
    // ipcRenderer.send(`hide-tab-preview-${store.windowId}`);
    // store.tabs.canShowPreview = true;
  };

  return (
    <StyledTab
      selected={selectKey === tab.id}
      onMouseDown={onMouseDown(tab)}
      onMouseUp={onMouseUp(tab)}
      onMouseEnter={onMouseEnter(tab)}
      onContextMenu={onContextMenu(tab)}
      // onClick={onClick(tab)}
      onMouseLeave={onMouseLeave}
      ref={tab.ref}
      className={selectKey === tab.id ? "selectedTab singleTab" : "singleTab"}
    >
      {/* {
        hoverKey === tab.id && <TabTitleHover>
          {tab.title}
        </TabTitleHover>
      } */}
      <TabContainer
        // hasTabGroup={tab.tabGroupId !== -1}
        pinned={tab.isPinned}
        selected={tab.isSelected}
        style={{
          backgroundColor: selectKey === tab.id
            ? defaultHoverColor
            : hoverKey === tab.id
              ? '#CCE4FB'
              : defaultColor,
          borderColor:
            tab.isSelected && tab.tabGroupId !== -1
              ? tab.tabGroup?.color
              : 'transparent',
        }}

      >
        {selectKey !== tab.id && hoverKey !== tab.id && !isLast && chosenIndex-1!==index  && (
          <div className="baochui w-[1px] h-[22.5px] absolute top-[50%] -mt-[12px] right-[1px] bg-[#ccc]"></div>
        )}
        <Content tab={tab} />
      </TabContainer>
    </StyledTab>
  );
};
