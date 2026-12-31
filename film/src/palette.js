'use strict';
const groups = {};
function group(title, data) {
  groups[title] = data.trim().split('\n').map(row => {
    const [name,latex,preview] = row.split('|');
    return {name,latex,preview:preview || latex.replace(/#[@?]/g,'\\square ')};
  });
}
function symbols(title, data) {
  groups[title] = data.split(' ').map(latex=>({name:latex,latex,preview:latex}));
}
group('常用',String.raw`分数|\frac{#@}{#?}
平方根|\sqrt{#@}
上标|^{#?}|x^2
下标|_{#?}|x_i
上下标|_{#?}^{#?}|x_i^n
圆括号|\left(#@\right)
求和|\sum_{#?}^{#?}|\sum_{i=1}^n
积分|\int_{#?}^{#?}|\int_a^b
极限|\lim_{#?\to #?}|\lim_{x\to 0}
向量|\vec{#@}|\vec{x}
均值|\bar{#@}|\bar{x}
矩阵|\begin{bmatrix}#?&#?\\#?&#?\end{bmatrix}|\begin{bmatrix}a&b\\c&d\end{bmatrix}
偏导数|\frac{\partial #@}{\partial #?}|\frac{\partial y}{\partial x}
无穷|\infty
加减|\pm
小于等于|\le
大于等于|\ge
不等于|\ne
属于|\in
右箭头|\to`);
group('分式与根式',String.raw`分数|\frac{#@}{#?}
斜分式|#@/#?|a/b
倒数|\frac{1}{#@}
平方根|\sqrt{#@}
立方根|\sqrt[3]{#@}
多次根|\sqrt[#?]{#@}|\sqrt[n]{x}
平方|^{2}|x^2
立方|^{3}|x^3
乘方|^{#?}|x^n
下标|_{#?}|x_i
上下标|_{#?}^{#?}|x_i^j
逆矩阵|^{-1}|A^{-1}
转置|^{\mathrm{T}}|A^{\mathrm{T}}
阶乘|#@!|n!
百分数|#@\%|x\%`);
group('微积分',String.raw`积分|\int
定积分|\int_{#?}^{#?}|\int_a^b
二重积分|\iint
三重积分|\iiint
曲线积分|\oint
求和|\sum_{#?}^{#?}|\sum_{i=1}^n
连乘|\prod_{#?}^{#?}|\prod_{i=1}^n
极限|\lim_{#?\to #?}|\lim_{x\to 0}
导数|\frac{d#@}{d#?}|\frac{dy}{dx}
偏导|\frac{\partial #@}{\partial #?}|\frac{\partial y}{\partial x}
二阶导数|\frac{d^2#@}{d#?^2}|\frac{d^2y}{dx^2}
二阶偏导|\frac{\partial^2 #@}{\partial #?^2}|\frac{\partial^2 y}{\partial x^2}
偏微分|\partial
梯度|\nabla
拉普拉斯|\nabla^2
趋向|\to
无穷|\infty
增量|\Delta
累并|\bigcup_{#?}^{#?}|\bigcup_i^n
累交|\bigcap_{#?}^{#?}|\bigcap_i^n`);
group('括号与标记',String.raw`圆括号|\left(#@\right)
方括号|\left[#@\right]
花括号|\left\{#@\right\}
绝对值|\left\lvert #@\right\rvert
范数|\left\lVert #@\right\rVert
内积|\left\langle #@,#?\right\rangle
向上取整|\left\lceil #@\right\rceil
向下取整|\left\lfloor #@\right\rfloor
上横线|\overline{#@}
下横线|\underline{#@}
向量|\vec{#@}|\vec{x}
帽号|\hat{#@}|\hat{x}
波浪号|\tilde{#@}|\tilde{x}
一阶点|\dot{#@}|\dot{x}
二阶点|\ddot{#@}|\ddot{x}
粗体|\mathbf{#@}|\mathbf{A}
正体|\mathrm{#@}|\mathrm{R}
花体 L|\mathcal{L}|\mathcal{L}`);
groups['矩阵'] = [];
for (const [env,label] of Object.entries({bmatrix:'方括号',pmatrix:'圆括号',vmatrix:'行列式',matrix:'无括号'})) {
  for (const [m,n] of [[2,2],[3,3],[1,3],[3,1]]) {
    const matrix = fill => '\\begin{'+env+'}'+Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>fill(i,j)).join('&')).join('\\\\')+'\\end{'+env+'}';
    groups['矩阵'].push({name:label+' '+m+'×'+n,latex:matrix(()=>'#?'),preview:matrix((i,j)=>String(i===j?1:0))});
  }
}
symbols('函数',String.raw`\sin \cos \tan \cot \sec \csc \arcsin \arccos \arctan \sinh \cosh \tanh \log \ln \exp \min \max \det \sup \inf`);
symbols('关系与集合',String.raw`= \ne \approx \equiv < > \le \ge \propto \sim \in \notin \subset \subseteq \supset \supseteq \cup \cap \emptyset \forall \exists \neg \land \lor \to \leftarrow \leftrightarrow \Rightarrow \Leftrightarrow \perp \mathbb{R} \mathbb{N} \mathbb{Z} \mathbb{C} \mathbb{Q} \pm \times \div \cdot \otimes`);
symbols('希腊字母',String.raw`\alpha \beta \gamma \delta \epsilon \varepsilon \zeta \eta \theta \vartheta \iota \kappa \lambda \mu \nu \xi o \pi \rho \sigma \tau \upsilon \phi \varphi \chi \psi \omega \Gamma \Delta \Theta \Lambda \Xi \Pi \Sigma \Upsilon \Phi \Psi \Omega`);
symbols('键盘','7 8 9 + - x y z ( ) 4 5 6 \\times \\div a b c [ ] 1 2 3 = . i j k n 0');
symbols('字母','a b c d e f g h i j k l m n o p q r s t u v w x y z A B C D E F G H I J K L M N O P Q R S T U V W X Y Z');
