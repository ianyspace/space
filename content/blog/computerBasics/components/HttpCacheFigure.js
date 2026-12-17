import React from 'react';
import PropTypes from 'prop-types';

import styles from './HttpCacheFigure.module.scss';

const cx = (...names) => names.map((name) => styles[name]).filter(Boolean).join(' ');

/**
 * HTTP 浏览器缓存两级决策流程图解：强缓存 -> 协商缓存。
 */
const HttpCacheFigure = function ({ caption = '' }) {
  return (
    <div className={styles.httpc}>
      {/* 起点 */}
      <div className={styles['httpc-start-row']}>
        <div className={styles['httpc-start']}>浏览器发起 HTTP 请求</div>
      </div>

      <div className={styles['httpc-down']}>↓ 检查本地缓存</div>

      {/* 阶段一：强缓存 */}
      <div className={cx('httpc-stage', 'httpc-stage-strong')}>
        <div className={styles['httpc-stage-head']}>
          <span className={styles['httpc-num']}>1</span>
          <span className={styles['httpc-stage-title']}>强缓存检查</span>
          <span className={styles['httpc-stage-tag']}>不发网络请求</span>
        </div>
        <div className={styles['httpc-stage-meta']}>
          优先级：<code>Cache-Control: max-age</code> &gt; <code>Expires</code>
        </div>

        <div className={styles['httpc-branches']}>
          <div className={cx('httpc-branch', 'httpc-branch-hit')}>
            <span className={styles['httpc-cond']}>未过期（命中）</span>
            <span className={styles['httpc-result']}>
              直接读取本地缓存
              <strong>200 from memory / disk cache</strong>
            </span>
          </div>
          <div className={cx('httpc-branch', 'httpc-branch-miss')}>
            <span className={styles['httpc-cond']}>已过期 / no-cache（未命中）</span>
            <span className={styles['httpc-result']}>
              带上条件头向服务端校验
              <strong>进入阶段 2：协商缓存 ↓</strong>
            </span>
          </div>
        </div>
      </div>

      <div className={styles['httpc-down']}>↓ 携带 If-None-Match / If-Modified-Since 请求服务端</div>

      {/* 阶段二：协商缓存 */}
      <div className={cx('httpc-stage', 'httpc-stage-nego')}>
        <div className={styles['httpc-stage-head']}>
          <span className={styles['httpc-num']}>2</span>
          <span className={styles['httpc-stage-title']}>协商缓存校验</span>
          <span className={styles['httpc-stage-tag']}>服务端比对资源指纹</span>
        </div>
        <div className={styles['httpc-stage-meta']}>
          优先级：<code>ETag / If-None-Match</code> &gt; <code>Last-Modified / If-Modified-Since</code>
        </div>

        <div className={styles['httpc-branches']}>
          <div className={cx('httpc-branch', 'httpc-branch-hit')}>
            <span className={styles['httpc-cond']}>资源未变更（命中）</span>
            <span className={styles['httpc-result']}>
              服务端不返回响应体，复用本地副本
              <strong>304 Not Modified</strong>
            </span>
          </div>
          <div className={cx('httpc-branch', 'httpc-branch-update')}>
            <span className={styles['httpc-cond']}>资源已变更（未命中）</span>
            <span className={styles['httpc-result']}>
              返回新资源并刷新本地缓存
              <strong>200 OK + 新内容</strong>
            </span>
          </div>
        </div>
      </div>

      <div className={styles['httpc-summary']}>
        一句话记住：<strong>强缓存</strong>看时间，命中 0 请求；<strong>协商缓存</strong>看指纹，没变返 <code>304</code> 省流量，变了返 <code>200</code> 拉新内容。
      </div>

      {caption && <div className={styles['httpc-caption']}>{caption}</div>}
    </div>
  );
};

HttpCacheFigure.propTypes = {
  caption: PropTypes.string,
};

export default HttpCacheFigure;
