import React, { useState, useEffect, useRef } from 'react';

import { AddTab, StyledTabbar, TabsContainer } from './style';
import Tab from '../Tab';
import { ITab, TABS_PADDING, animateTab } from '../tabClass';
import { ICON_ADD } from '../icon/icons';
const filePath = process.env.REACT_APP_FILEPATH;


let timeout: any;

const onMouseEnter = () => {
  clearTimeout(timeout);
};

const onTabsMouseLeave = () => {
  timeout = setTimeout(() => {
    // store.tabs.removedTabs = 0;
    // store.tabs.updateTabsBounds(true);
  }, 300);
};

let leftMargins = 0;
const options = [{ active: true, url: "", pinned: false, id: 1 }, { active: false, url: "", pinned: false, id: 2 }]
let scrollable = false;
let addTabLeft = 0;
let isDragging = false;
let lastScrollLeft = 0;
let lastMouseX = 0;
let mouseStartX = 0;
let tabStartX = 0;
const selectedTabUse: { content: any } = { content: null }


const Tabbar = (props) => {
  const { pluginTabs, addNewpage, openPlugin, removeCurrent } = props;
  const [list, setList] = useState([]);
  const [selectKey, setSelectKey] = useState<string | number>(0);
  const [hoverKey, setHoverKey] = useState(0);
  const [selectedTab, setSelectedTab] = useState(null);
  const containerRef = useRef<HTMLInputElement>(null!);
  const addTabRef = useRef<HTMLInputElement>(null!);

  const onWheel = (e: any) => {
    if (!containerRef.current) return;

    const { deltaX, deltaY } = e;
    const { scrollLeft } = containerRef.current;

    const delta = Math.abs(deltaX) >= Math.abs(deltaY) ? deltaX : -deltaY;
    const target = delta / 2;

    // store.tabs.scrollingToEnd = false;

    containerRef.current.scrollLeft = scrollLeft + target;
  };

  const onAddTabClick = () => {
    const index = list.findIndex((item) => item.id === "newLabelPage");
    const tabConfig = {
      main: "newLabelPage.html",
      name: "newLabelPage",
      pluginName: "新标签页",
      pluginType: "ui",
      // preload: "preload.js",
      version: "0.0.0",
      cmd: "新标签页",
      logo: filePath + "/icon/global/global_logo_a.png",
      feature: {
        code: "newLabelPage",
      }
    }

    if (index !== -1) {
      setSelectKey(tabConfig.name)
      addNewpage();
      return;
    }

    console.log(addNewpage, "addNewpageaddNewpageaddNewpage")
    list.push(new ITab({ active: true, pinned: null, logo: tabConfig.logo, title: tabConfig.pluginName, closable: true, content: tabConfig }, tabConfig.name));

    setList(list.concat([]));
    setSelectKey(tabConfig.name);
    addNewpage();
  };
  useEffect(() => {
    const tabs = pluginTabs.map((option, key) => {
      key === 0 && selectKey === 0 && setSelectKey(option.key)
      const tab = new ITab(option, option.key);
      return tab;
    });

    setList(tabs);
  }, [])

  const onResize = (e: Event) => {
    if (e.isTrusted) {
      updateTabsBounds(false);
    }
  }

  const onMouseUp = () => {

    isDragging = false;
    console.log(selectedTab, "selectedTabselectedTabonMouseUp", list)
    if (selectedTab) {
      selectedTab.isDragging = false;
      setSelectedTab(null)
      updateTabsBounds(true)
      setList(list.concat([]));
    }

    // updateTabsBounds(true);
  };

  const onMouseMove = (e: any) => {
    if (isDragging && selectedTab) {
      const container = containerRef;

      // const boundingRect = container.current.getBoundingClientRect();
      console.log(selectedTab, "selectedTabselectedTab")

      if (Math.abs(e.pageX - mouseStartX) < 5) {
        return;
      }

      // store.canOpenSearch = false;

      // selectedTab.isDragging = true;

      const newLeft =
        tabStartX +
        e.pageX -
        mouseStartX -
        (lastScrollLeft - container.current.scrollLeft);

      let left = Math.max(0, newLeft);

      if (
        newLeft + selectedTab.width >
        container.current.scrollLeft +
        container.current.offsetWidth -
        TABS_PADDING +
        20
      ) {
        left =
          container.current.scrollLeft +
          container.current.offsetWidth -
          selectedTab.width -
          TABS_PADDING +
          20;
      }

      console.log(left, tabStartX, e.pageX, mouseStartX, lastScrollLeft, container.current.scrollLeft, "leftleft")

      selectedTab.setLeft(left, false);

      // if (
      //   e.pageY > TOOLBAR_HEIGHT + 16 ||
      //   e.pageY < -16 ||
      //   e.pageX < boundingRect.left ||
      //   e.pageX - boundingRect.left > store.addTab.left
      // ) {
      //   // TODO: Create a new window
      // }

      getTabsToReplace(
        selectedTab,
        lastMouseX - e.pageX >= 1 ? 'left' : 'right',
      );

      lastMouseX = e.pageX;
    }
  };

  const getTabsToReplace = (callingTab: ITab, direction: string) => {
    const tabs = list;
    const index = list.findIndex((item) => item.id === callingTab.id)

    if (direction === 'left') {
      for (let i = index - 1; i >= 0; i--) {
        const tab = tabs[i];

        if (callingTab.isPinned && !tab.isPinned) break;

        // const { tabGroup } = tab;

        // if (tabGroup) {
        //   const tabGroupTabs = tab.tabGroup.tabs;
        //   const lastTab = tabGroupTabs[tabGroupTabs.length - 1];

        //   if (
        //     callingTab.tabGroupId !== tab.tabGroupId &&
        //     callingTab.left <= lastTab.left + lastTab.width * 0.75
        //   ) {
        //     callingTab.tabGroupId = tab.tabGroupId;
        //     updateTabsBounds(true);
        //   }
        // }

        if (callingTab.left <= tab.width / 2 + tab.left) {
          replaceTab(tabs[i + 1], tab);
        } else {
          break;
        }
      }
    } else if (direction === 'right') {
      for (let i = index + 1; i < tabs.length; i++) {
        const tab = tabs[i];

        if (callingTab.isPinned && !tab.isPinned) break;

        // const { tabGroup } = tab;

        // if (tabGroup) {
        //   const tabGroupTabs = tab.tabGroup.tabs;
        //   const firstTab = tabGroupTabs[0];

        //   if (
        //     callingTab.tabGroupId !== tab.tabGroupId &&
        //     callingTab.left + callingTab.width >= firstTab.left
        //   ) {
        //     callingTab.tabGroupId = tab.tabGroupId;
        //     // updateTabsBounds(true);
        //   }
        // }

        if (callingTab.left + callingTab.width >= tab.width / 2 + tab.left) {
          replaceTab(tabs[i - 1], tab);
        } else {
          break;
        }
      }
    }
  }

  const replaceTab = (firstTab: ITab, secondTab: ITab) => {
    const index = list.findIndex((item) => item.id === secondTab.id);
    const firstIndex = list.findIndex((item) => item.id === firstTab.id);
    // const listCopy = [...list];

    list[firstIndex] = secondTab;
    list[index] = firstTab;

    console.log(list, "selectedTabselectedTabonMouseUp", firstTab, secondTab, firstIndex, index)

    // setList(listCopy);

    // firstTab.updateData();
    // secondTab.updateData();

    updateTabsBounds(true);
  }

  useEffect(() => {
    // updateTabsBounds(false);
    // containerRef.current.scrollLeft = containerRef.current.scrollWidth;
    window.addEventListener('resize', onResize);
    (window as any).observerTab = (config) => {
      console.log(config, "configconfigconfig", list);
      if (!list.length) {
        setSelectKey(config.key);
        return;
      }
      if (config) {
        const showLogo = /^http/.test(config.content.logo) ? config.content.logo : filePath + config.content.logo;
        if (config.deleteTab) {
          const findIndex = list.findIndex((element) => element.id === "newLabelPage");
          const yetIndex = list.findIndex((element) => element.id === config.key);
          console.log(yetIndex, config, pluginTabs, "yetIndexyetIndexyetIndex", list)
          if (yetIndex === -1) {
            list.splice(findIndex, 1, new ITab({ active: true, pinned: null, logo: showLogo, title: config.title, closable: true, content: config.content }, config.key));
            setList(list.concat([]));
            setSelectKey(config.key);
          } else {
            setSelectKey(config.key);
          }
        } else {
          const findIndex = list.findIndex((element) => element.id === config.key);
          if (findIndex === -1 || config.content.noReplace) {
            list.push(new ITab({ active: true, pinned: null, logo: showLogo, title: config.title, closable: true, content: config.content }, config.key));
            setList(list.concat([]));
            setSelectKey(config.key);
          } else {
            setSelectKey(config.key);
          }
        }
        console.log(config, "configconfigconfig", list, config.key, selectKey);
      }
    }

    return () => {
      window.removeEventListener('resize', onResize);
    }
  }, [list])

  useEffect(() => {
    console.log(selectedTab, "selectedTabselectedTabuseEffect")
    selectedTabUse.content = selectedTab
    updateTabsBounds(true);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
    }
  }, [selectedTab, list])

  const containerWidth = () => {
    if (containerRef.current) {
      return containerRef.current.offsetWidth;
    }
    return 0;
  }

  const updateTabsBounds = (animation: boolean) => {
    console.log(selectedTab, "selectedTabselectedTabupdateTabsBounds")
    calculateTabMargins();
    setTabsWidths(animation);
    // setTabGroupsLefts(animation);
    setTabsLefts(animation);
  }

  const setTabsLefts = (animation: boolean) => {
    const tabs = list.filter((x) => !x.isClosing);

    let left = 0;

    for (const tab of tabs) {
      left += tab.marginLeft;

      if (!tab.isDragging) {
        tab.setLeft(left, animation);
      }

      left += tab.width + TABS_PADDING;
    }

    setLeft(
      Math.min(left, containerWidth() + TABS_PADDING),
      animation,
    );
  }

  const setLeft = (left: number, animation: boolean) => {
    console.log(left, addTabRef.current, "addTabRef.current")
    animateTab('left', left, addTabRef.current, animation);
    addTabLeft = left;
  }

  const setTabGroupsLefts = (animation: boolean) => {
    const tabs = list.filter((x) => !x.isClosing);

    let left = 0;
    let currentGroup;

    for (const tab of tabs) {
      const group = tab.tabGroup;
      if (tab.tabGroupId !== currentGroup) {
        if (group) {
          group.setLeft(left + 8, animation && !tab.tabGroup.isNew);
          group.isNew = false;
        }

        left += tab.marginLeft;

        currentGroup = tab.tabGroupId;
      }

      left += tab.width + TABS_PADDING;
    }
  }

  const setTabsWidths = (animation: boolean) => {
    const tabs = list.filter((x) => !x.isClosing);

    let currentGroup;

    console.log(tabs, "tabstabstabs", leftMargins, containerWidth())

    for (const tab of tabs) {
      const width = tab.getWidth(containerWidth(), tabs, leftMargins);
      console.log("widthwidth", width)
      tab.setWidth(width, animation);
      // const group = tab.tabGroup;

      // if (group) {
      //   if (group !== currentGroup) {
      //     if (currentGroup) {
      //       currentGroup.setWidth(currentGroup.width, animation);
      //     }
      //     group.width = tab.marginLeft - 8 - TABS_PADDING;
      //     currentGroup = group;
      //   }
      //   group.width = group.width + width + TABS_PADDING;
      // }

      scrollable = width === 72;
    }

    // if (currentGroup) {
    //   currentGroup.setWidth(currentGroup.width, animation);
    // }
  }

  const calculateTabMargins = () => {
    const tabs = list.filter((x) => !x.isClosing);

    // let currentGroup = 0;

    leftMargins = 0;

    for (const tab of tabs) {
      tab.marginLeft = 0;

      // if (tab.tabGroupId !== currentGroup) {
      //   if (tab.tabGroup) {
      //     tab.marginLeft = tab.tabGroup.placeholderRef.current.offsetWidth + 16;
      //   } else {
      //     tab.marginLeft = 6;
      //   }

      //   currentGroup = tab.tabGroupId;
      // }

      leftMargins += 6;
    }
  }

  const setCurrentVariate = (setCurrentObj) => {
    const {
      setIsDragging,
      setMouseStartX,
      setTabStartX,
      setLastMouseX,
      setLastScrollLeft } = setCurrentObj;
    if (setIsDragging !== null && setIsDragging !== undefined) {
      isDragging = setIsDragging;
    }
    if (setMouseStartX !== null && setMouseStartX !== undefined) {
      mouseStartX = setMouseStartX;
    }
    if (setTabStartX !== null && setTabStartX !== undefined) {
      tabStartX = setTabStartX
    }
    if (setLastMouseX !== null && setLastMouseX !== undefined) {
      lastMouseX = setLastMouseX
    }
    if (setLastScrollLeft !== null && setLastScrollLeft !== undefined) {
      lastScrollLeft = setLastScrollLeft
    }
  }

  const [chosenIndex,setChosenIndex]=useState<number>(0)
  useEffect(()=>{
    setChosenIndex( list.findIndex(item=>item.id===selectKey)||0)

  },[selectKey,list])

  return (
    <StyledTabbar>
      <TabsContainer
        onMouseEnter={onMouseEnter}
        onMouseLeave={onTabsMouseLeave}
        onWheel={onWheel}
        ref={containerRef}
      >
        {/* <TabGroups /> */}
        {list.map((item, index) => (
          <Tab
            // key={item.id}
            tab={item}
            stateObject={{
              hoverKey, setHoverKey, selectKey, setSelectKey, list, setList, setSelectedTab, containerRef,
              isLast: index === ((list?.length || 1) - 1),
              chosenIndex,
              index
            }}
            openPlugin={openPlugin}
            removeCurrent={removeCurrent}
            setCurrentVariate={setCurrentVariate}
          />
        ))}
      </TabsContainer>
      <AddTab
        icon={ICON_ADD}
        onClick={onAddTabClick}
        divRef={(r: any) => (addTabRef.current = r)}
      />
      {/* {store.isCompact && <AddressBarContainer />} */}
    </StyledTabbar>
  );
};

export default Tabbar;
