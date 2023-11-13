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
