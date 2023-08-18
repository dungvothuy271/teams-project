import React, { useEffect, useState, useMemo } from 'react'
import { Input, Tree, Modal, Checkbox, Upload, List, Empty, Avatar } from 'antd'
import { AlarmClock, HandRight } from '@icon-park/react';
import moment from 'moment'
import style from './cardSingle.less'

interface CardSingleBoxProps {
  cardItemn: { [key: string]: any },
  deleteNode: (item: { [key: string]: any }, checkOut: boolean) => void
}

const gradeOption =  [
  { label: 'P1', value: 1, style: {color: '#E54D42'}, color: '#E54D42' },
  { label: 'P2', value: 2, style: {color: '#E58142'}, color: '#E58142' },
  { label: 'P3', value: 3, style: {color: '#FDBB31'}, color: '#FDBB31' },
  { label: 'P4', value: 4, style: {color: '#57B372'}, color: '#57B372' },
  // { label: 'P5', value: 5, style: {color: '#429EE5'}, color: '#429EE5' },
  // { label: 'P6', value: 6, style: {color: '#9199AA'}, color: '#9199AA' },
];

const CardSingleBox: React.FC<CardSingleBoxProps> = (props) => {
  const { cardItemn, deleteNode } = props

  const userNameStr = useMemo(() => {
    let returnStr = ''
    cardItemn.accept_users_info && cardItemn.accept_users_info.map((memberItem, memberKey) => {
      if (memberKey !== cardItemn.accept_users_info.length - 1) {
        returnStr = returnStr + memberItem.name + ','
      } else {
        returnStr = returnStr + memberItem.name
      }
    })

    return returnStr
  }, [cardItemn])

  const onChange = (e) => {
    console.log(`checked = ${e.target.checked}`);
    e.target.checked && deleteNode(cardItemn, e.target.checked)
    return false
  }

  console.log(cardItemn, 'cardItemncardItemncardItemn')
  return <div className={style.cardSingleBox}>
    <div className = {style.cardSingleBoxPriority} style={{backgroundColor: gradeOption.find(itemChild => itemChild.value === cardItemn.priority)?.color}}></div>
    <div className={style.cardSingleBoxCheckout}>
      <Checkbox checked={false} onChange={onChange}></Checkbox>
    </div>
    <div className={style.cardSingleBoxContent}>
      <h2 className={style.cardSingleBoxContentTitle}>
        {cardItemn.title || cardItemn.name}
      </h2>
      <span className={style.cardSingleBoxContentdescribe} dangerouslySetInnerHTML={{ __html: cardItemn.description || cardItemn.task_path }}>
      </span>
      <div className={style.cardSingleBoxContentTagWarpper}>
        {
          cardItemn.tags && cardItemn.tags.map((itemTags, key) => (
            <span className={style.cardSingleBoxContentTag} key={key} style={{ backgroundColor: itemTags.color || '#4388FF' }}>
              {itemTags.tag}
            </span>
          ))
        }
        <div className={style.cardSingleBoxContentTagWarpperDiscribe}>
          {
            userNameStr && <span className={style.taskStatusMoudle}>
              <HandRight style={{ verticalAlign: 'middle' }} theme="outline" size="14" fill="#9199AA"/>
              <span className={style.pointPerson} title={userNameStr}>
                {userNameStr}
              </span>
            </span>
          }
          <span className={style.taskStatusMoudle}>
            <AlarmClock style={{ verticalAlign: 'middle' }} theme="outline" size="14" fill="#9199AA"/>
            <span className={style.dateField}>{
              cardItemn.endedAt ?
              moment(cardItemn.endedAt).format('YYYY-MM-DD')
              : moment(cardItemn.pt_planend_at_time).format('YYYY-MM-DD')
            }</span>
          </span>
        </div>
      </div>
    </div>
  </div>
}

export default CardSingleBox;
