import styled, { css } from 'styled-components';

import { ICON_CLOSE } from '../icon/icons';
import { TAB_PINNED_WIDTH } from '../tabs';

interface CloseProps {
  visible: boolean;
  theme?: any;
}

export const transparency = {
  text: {
    high: 0.87,
    medium: 0.6,
    disabled: 0.38,
  },
  icons: {
    active: 0.87,
    inactive: 0.6,
    disabled: 0.38,
  },
  dividers: 0.12,
};

export const centerIcon = (size: number | 'contain' = 'contain') => {
  let s: string = size.toString();

  if (typeof size === 'number') s += 'px';

  return `
    background-size: ${s};
    background-position: center;
    background-repeat: no-repeat;
`;
};

export const StyledClose = styled.div`
  height: 20px;
  width: 20px;
  margin-left: 2px;
  margin-right: 6px;
  border-radius: 2px;
  background-image: url('${ICON_CLOSE}');
  transition: 0.1s background-color;
  z-index: 10;
  ${centerIcon(16)};

    ${({ visible, theme }: CloseProps) => css`
      opacity: ${visible ? transparency.icons.inactive : 0};
      display: ${visible ? 'block' : 'none'};
      filter: ${theme['toolbar.lightForeground'] ? 'invert(100%)' : 'none'};
    `}

  &:hover {
    background-color: rgba(0, 0, 0, 0.1);
  }
`;

interface ActionProps {
  visible: boolean;
  icon: string;
  theme?: any;
}

export const StyledAction = styled.div`
  height: 20px;
  width: 20px;
  margin-left: 2px;
  border-radius: 2px;
  transition: 0.1s background-color;
  z-index: 10;
  ${centerIcon(16)};

  ${({ visible, theme, icon }: ActionProps) => css`
      opacity: ${visible ? transparency.icons.inactive : 0};
      display: ${visible ? 'block' : 'none'};
      filter: ${theme['toolbar.lightForeground'] ? 'invert(100%)' : 'none'};
      background-image: url('${icon}');
    `}

  &:hover {
    background-color: rgba(0, 0, 0, 0.1);
  }
`;

interface PinActionProps {
  visible: boolean;
  icon: string;
  theme?: any;
}

export const StyledPinAction = styled.div`
  height: 12px;
  width: 12px;
  border-radius: 100%;
  transition: 0.1s background-color;
  z-index: 10;
  position: fixed;
  right: 8px;
  top: 8px;
  ${centerIcon(10)};

  ${({ visible, theme, icon }: PinActionProps) => css`
      display: ${visible ? 'block' : 'none'};
      background-color: ${theme['toolbar.lightForeground'] ? 'rgb(255, 255, 255)' : 'rgb(0, 0, 0)'
    };
      background-image: url('${icon}');
    `}

  &:hover {
    filter: invert(100%);
  }
`;

interface TabProps {
  selected: boolean;
}

export const StyledTab = styled.div`
  position: absolute;
  height: 100%;
  width: 0;
  left: 0;
  will-change: width, transform;
  -webkit-app-region: no-drag;
  display: flex;
  backface-visibility: hidden;

  ${({ selected }: TabProps) => css`
    z-index: ${selected ? 2 : 1};
  `};
`;

interface TitleProps {
  isIcon: boolean;
  selected: boolean;
  theme?: any;
}

export const StyledTitle = styled.div`
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: 0.2s margin-left;
  margin-left: 8px;
  min-width: 0;
  flex: 1;

  ${({ isIcon, selected, theme }: TitleProps) => css`
    margin-left: ${!isIcon ? 0 : 12}px;
    color: ${selected
      ? theme['tab.selected.textColor']
      : theme['tab.textColor']};
  `};
`;

export const StyledIcon = styled.div`
  height: 16px;
  min-width: 16px;
  transition: 0.2s opacity, 0.2s min-width;
  ${centerIcon()};
  ${({ isIconSet }: { isIconSet: boolean }) => css`
    min-width: ${isIconSet ? 0 : 16},
    opacity: ${isIconSet ? 0 : 1};
  `};
`;

export const StyledContent = styled.div`
  overflow: hidden;
  z-index: 2;
  align-items: center;
  display: flex;
  margin-left: 10px;
  flex: 1;
`;

interface TabContainerProps {
  pinned: boolean;
  theme?: any;
  hasTabGroup: boolean;
  selected?: boolean;
}

export const TabTitleHover = styled.div`
  position: absolute;
  max-height: 56px;
  max-width: 800px;
  bottom: 32px;
  font-size: 14px;
  z-index: 10
`;

export const TabContainer = styled.div`
  position: relative;

  width: 100%;
  align-items: center;
  overflow: hidden;
  display: flex;
  cursor: pointer;
  backface-visibility: hidden;
  transition: 0.1s background-color;
  border-bottom: transparent !important;
  border: 2px solid;

  ${({ pinned, theme, hasTabGroup, selected }: TabContainerProps) => css`
    max-width: ${pinned ? `${TAB_PINNED_WIDTH}px` : '100%'};
    margin-top: ${theme.tabMarginTop}px;
    height: ${theme.tabHeight}px;
    border-radius: ${theme.isCompact && !hasTabGroup ? '4px' : 'auto'};
    border-top-left-radius: 4px;
    border-top-right-radius: 4px;
    box-shadow: ${selected ? 'none' : 'none'};

   
  `};
`;
