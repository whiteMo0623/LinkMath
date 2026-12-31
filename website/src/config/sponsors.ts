export const tipLabel = (en:boolean) => en ? 'Tip the developer' : '打赏开发者';

// Personal payment images are published with the maintainer's consent.
// Remove these entries AND their files before deploying a fork.
export const sponsors = [
  {id:'wechat', zh:'微信支付', en:'WeChat Pay', image:'support/wechat.png', enabled:true},
  {id:'alipay', zh:'支付宝', en:'Alipay', image:'support/alipay.jpg', enabled:true}
].filter(item => item.enabled);
