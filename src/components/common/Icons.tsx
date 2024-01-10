import Icon from '@ant-design/icons';
import { CustomIconComponentProps } from '@ant-design/icons/lib/components/Icon';
import React from 'react';
import { ReactComponent as DownSvg } from 'src/assets/icons/down.svg';
import { ReactComponent as ChosenSvg } from 'src/assets/icons/chosen.svg';
import { ReactComponent as PlusSvg } from 'src/assets/icons/plus.svg';
import { ReactComponent as EditSvg } from 'src/assets/icons/edit.svg';
import { ReactComponent as DeleteSvg } from 'src/assets/icons/delete.svg';
import { ReactComponent as CloseSvg } from 'src/assets/icons/close.svg';
import { ReactComponent as RightSvg } from 'src/assets/icons/right.svg';
import { ReactComponent as ExitSvg } from 'src/assets/icons/exit.svg';
import { ReactComponent as DefaultUpSvg } from 'src/assets/icons/common_up_default.svg';
import { ReactComponent as DefaultDownSvg } from 'src/assets/icons/common_down_default.svg';
import { ReactComponent as SecondaryUpSvg } from 'src/assets/icons/common_down_secondary.svg';
import { ReactComponent as SecondaryDownSvg } from 'src/assets/icons/common_up_secondary.svg';
import { ReactComponent as DefaultMoreSvg } from 'src/assets/icons/common_more_default.svg';

export const DownIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon {...props} component={DownSvg}></Icon>
);

export const ChosenIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon {...props} component={ChosenSvg}></Icon>
);

export const PlusIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon {...props} component={PlusSvg}></Icon>
);
export const EditIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon {...props} component={EditSvg}></Icon>
);
export const DeleteIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon {...props} component={DeleteSvg}></Icon>
);
export const CloseIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon {...props} component={CloseSvg}></Icon>
);
export const RightIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon {...props} component={RightSvg}></Icon>
);
export const ExitIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon {...props} component={ExitSvg}></Icon>
);
export const DefaultUpIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon {...props} component={DefaultUpSvg}></Icon>
);
export const DefaultDownIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon {...props} component={DefaultDownSvg}></Icon>
);
export const SecondaryUpIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon {...props} component={SecondaryUpSvg}></Icon>
);
export const SecondaryDownIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon {...props} component={SecondaryDownSvg}></Icon>
);
export const DefaultMoreIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon {...props} component={DefaultMoreSvg}></Icon>
);
