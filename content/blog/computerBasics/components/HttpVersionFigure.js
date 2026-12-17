import React from 'react';
import PropTypes from 'prop-types';

import styles from './HttpVersionFigure.module.scss';

const cx = (...names) => names.map((name) => styles[name]).filter(Boolean).join(' ');

/**
 * HTTP/1.0 -> HTTP/1.1 -> HTTP/2 -> HTTP/3 传输演进与队头阻塞对比图解。
 */
const HttpVersionFigure = function ({ caption = '' }) {
  return (
    <div className={styles.httpv}>
      <div className={styles['httpv-grid']}>
        {/* HTTP/1.0 */}
        <div className={cx('httpv-card', 'httpv-v10')}>
          <div className={styles['httpv-head']}>
            <span className={styles['httpv-ver']}>HTTP/1.0</span>
            <span className={styles['httpv-tag']}>短连接</span>
          </div>
          <p className={styles['httpv-desc']}>每次请求都重新建立并关闭 TCP 连接</p>

          <div className={styles['httpv-canvas']}>
            <div className={styles['httpv-lane']}>
              <span className={styles['httpv-lane-name']}>TCP 1</span>
              <div className={styles['httpv-track']}>
                <span className={cx('httpv-blk', 'httpv-blk-hs')}>握手</span>
                <span className={cx('httpv-blk', 'httpv-blk-s1')}>Req 1 → Res 1</span>
                <span className={cx('httpv-blk', 'httpv-blk-close')}>关闭</span>
              </div>
            </div>
            <div className={styles['httpv-lane']}>
              <span className={styles['httpv-lane-name']}>TCP 2</span>
              <div className={styles['httpv-track']}>
                <span className={cx('httpv-blk', 'httpv-blk-hs')}>握手</span>
                <span className={cx('httpv-blk', 'httpv-blk-s2')}>Req 2 → Res 2</span>
                <span className={cx('httpv-blk', 'httpv-blk-close')}>关闭</span>
              </div>
            </div>
          </div>

          <div className={cx('httpv-foot', 'httpv-foot-warn')}>
            痛点：频繁三次握手，建连开销大
          </div>
        </div>

        {/* HTTP/1.1 */}
        <div className={cx('httpv-card', 'httpv-v11')}>
          <div className={styles['httpv-head']}>
            <span className={styles['httpv-ver']}>HTTP/1.1</span>
            <span className={styles['httpv-tag']}>Keep-Alive + 管道化</span>
          </div>
          <p className={styles['httpv-desc']}>复用同一条 TCP，但响应必须严格按序返回</p>

          <div className={styles['httpv-canvas']}>
            <div className={styles['httpv-lane']}>
              <span className={styles['httpv-lane-name']}>单 TCP</span>
              <div className={styles['httpv-track']}>
                <span className={cx('httpv-blk', 'httpv-blk-s1')}>Req 1</span>
                <span className={cx('httpv-blk', 'httpv-blk-wait')}>Res 1 很慢…</span>
                <span className={cx('httpv-blk', 'httpv-blk-block')}>Req 2 排队卡住</span>
              </div>
            </div>
            <div className={styles['httpv-hint-row']}>
              浏览器被迫对同域名开 6 条 TCP 连接缓解
            </div>
          </div>

          <div className={cx('httpv-foot', 'httpv-foot-warn')}>
            痛点：<strong>应用层队头阻塞</strong>
          </div>
        </div>

        {/* HTTP/2 */}
        <div className={cx('httpv-card', 'httpv-v2')}>
          <div className={styles['httpv-head']}>
            <span className={styles['httpv-ver']}>HTTP/2</span>
            <span className={styles['httpv-tag']}>二进制分帧 · 多路复用</span>
          </div>
          <p className={styles['httpv-desc']}>多 Stream 交错发送，但共用一条 TCP 字节流</p>

          <div className={styles['httpv-canvas']}>
            <div className={styles['httpv-lane']}>
              <span className={styles['httpv-lane-name']}>单 TCP</span>
              <div className={styles['httpv-track']}>
                <span className={cx('httpv-blk', 'httpv-blk-s1')}>S1</span>
                <span className={cx('httpv-blk', 'httpv-blk-s2')}>S2</span>
                <span className={cx('httpv-blk', 'httpv-blk-loss')}>S2 丢包 ×</span>
                <span className={cx('httpv-blk', 'httpv-blk-block')}>全连接暂停等重传</span>
              </div>
            </div>
            <div className={styles['httpv-hint-row']}>
              HPACK 头部压缩 + Stream ID 重组，解决应用层阻塞
            </div>
          </div>

          <div className={cx('httpv-foot', 'httpv-foot-warn')}>
            痛点：<strong>TCP 层队头阻塞</strong>（一包丢，全流等）
          </div>
        </div>

        {/* HTTP/3 */}
        <div className={cx('httpv-card', 'httpv-v3')}>
          <div className={styles['httpv-head']}>
            <span className={styles['httpv-ver']}>HTTP/3</span>
            <span className={styles['httpv-tag']}>QUIC（基于 UDP）</span>
          </div>
          <p className={styles['httpv-desc']}>每个 Stream 独立可靠传输，互不阻塞</p>

          <div className={styles['httpv-canvas']}>
            <div className={styles['httpv-lane']}>
              <span className={styles['httpv-lane-name']}>Stream 1</span>
              <div className={styles['httpv-track']}>
                <span className={cx('httpv-blk', 'httpv-blk-s1')}>帧 1</span>
                <span className={cx('httpv-blk', 'httpv-blk-s1')}>帧 2</span>
                <span className={cx('httpv-blk', 'httpv-blk-ok')}>正常交付 ✓</span>
              </div>
            </div>
            <div className={styles['httpv-lane']}>
              <span className={styles['httpv-lane-name']}>Stream 2</span>
              <div className={styles['httpv-track']}>
                <span className={cx('httpv-blk', 'httpv-blk-s2')}>帧 1</span>
                <span className={cx('httpv-blk', 'httpv-blk-loss')}>丢包 ×</span>
                <span className={cx('httpv-blk', 'httpv-blk-s2')}>仅重传 S2</span>
              </div>
            </div>
          </div>

          <div className={cx('httpv-foot', 'httpv-foot-ok')}>
            突破：<strong>彻底解决队头阻塞</strong> · 0-RTT · 连接迁移
          </div>
        </div>
      </div>

      <div className={styles['httpv-summary']}>
        一句话记住演进主线：1.1 靠<strong>持久连接</strong>省握手，2.0 靠<strong>多路复用</strong>解应用层阻塞，3.0 换 <strong>QUIC/UDP</strong> 让各流独立，彻底解 TCP 队头阻塞。
      </div>

      {caption && <div className={styles['httpv-caption']}>{caption}</div>}
    </div>
  );
};

HttpVersionFigure.propTypes = {
  caption: PropTypes.string,
};

export default HttpVersionFigure;
