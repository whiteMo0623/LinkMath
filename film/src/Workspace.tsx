import { type ReactNode } from 'react';
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  ArrowRightLeft,
  BookOpen,
  ChevronDown,
  ClipboardPaste,
  Copy,
  Ellipsis,
  FileText,
  Grid2X2,
  Highlighter,
  IndentIncrease,
  List,
  ListOrdered,
  Menu,
  Minus,
  PaintRoller,
  Pilcrow,
  Plus,
  Printer,
  Redo2,
  Save,
  Scissors,
  Search,
  Share,
  SquareFunction,
  TextCursorInput,
  Undo2,
} from 'lucide-react';
import { MacOSWindow, center, full, lights, mid, ink, xy, scale } from './kit';
import { raw } from './Formula';

export const paper = {
  intro: '给定输入特征矩阵',
  clause: '，其中',
  seq: '表示序列长度，',
  dim: '表示特征维度。',
  transform: '通过三个独立的线性变换，可以得到查询矩阵、键矩阵和值矩阵：',
  attention: '随后，通过缩放点积注意力机制计算特征之间的相关性：',
  tail: '表示键向量的维度。',
};
export const batch = [
  [paper.intro + ' ', raw('space'), '，'],
  ['其中 ', raw('n'), ' 表示序列长度，', raw('d'), ' 表示特征维度。'],
  [paper.transform],
  [raw('qkv')],
  [paper.attention],
  [raw('attention')],
  ['其中，', raw('dk'), ' ' + paper.tail],
];
export function MacOSDesktop({ shift = 0 }: { shift?: number }) {
  return (
    <div
      style={{
        ...full,
        background: 'linear-gradient(118deg,#abbdd9,#dde0f6 48%,#ffd9c2)',
        overflow: 'hidden',
      }}
    >
      <svg width="2250" height="1300" viewBox="0 0 2250 1300" style={xy(-140 + shift, -96)}>
        <defs>
          {[
            ['#fce3d8', '#f5e2ed', '#c5c5e4', '#96a5ca'],
            ['#adbcd7', '#fff5eb', '#efe6ea', '#ced7ed'],
            ['#a4b6d1', '#cad7ed', '#9eafcf', '#7893b6'],
            ['#ffd6be', '#fde3d3', '#e1d9ee', '#bbbddb'],
            ['#fac7b1', '#ffe3c8', '#d1c3d9', '#a190b0'],
          ].map((colors, i) => (
            <linearGradient
              id={'wave' + i}
              key={i}
              x1={i % 2 ? '.6' : '0'}
              x2={i % 2 ? '.2' : '1'}
              y1="0"
              y2="1"
            >
              {colors.map((c, j) => (
                <stop stopColor={c} offset={j / 3} key={j} />
              ))}
            </linearGradient>
          ))}
        </defs>
        <path d="M0 0H2250V1300H0Z" fill="url(#wave0)" />
        <path d="M-80 1040C450 850 415 63 1220 197S1920 133 2330 -170V1400H-80Z" fill="url(#wave1)" />
        <path
          d="M-60 1074C518 1005 693 684 990 368Q1330 -50 1820 -60C912 -141 736 42 445 520Q195 896 -60 817"
          fill="url(#wave2)"
        />
        <path d="M-8 1242C1025 1324 763 519 1641 550Q2040 560 2320 26V1500H0Z" fill="url(#wave3)" />
        <path d="M139 1400C1099 1358 1328 1124 1702 766S2088 320 2300 348V1400Z" fill="url(#wave4)" />
      </svg>
    </div>
  );
}
export const editorTargets = { tab: [1012, 151], toggle: [417, 217], insert: [217, 217] };
function HomeTools() {
  return (
    <div style={{ ...xy(0, 0, 1700, 107), background: '#fff', color: '#303036' }}>
      <div style={{ ...mid(58, 48), ...center, flexDirection: 'column', fontSize: 18, gap: 7 }}>
        <ClipboardPaste size={34} color="#be894e" />
        粘贴
      </div>
      <Scissors style={xy(111, 15)} size={23} />
      <Copy style={xy(111, 56)} size={22} />
      <PaintRoller style={xy(153, 35)} size={27} color="#4873ba" />
      {[
        [201, 209, '等线'],
        [418, 98, '小四'],
      ].map(([x, w, name]) => (
        <div
          key={x}
          style={{
            ...xy(+x, 8, +w, 36),
            ...center,
            fontSize: 19,
            justifyContent: 'space-between',
            padding: '0 10px',
            border: '1px solid #e1e2e6',
            borderRadius: 6,
          }}
        >
          {name}
          <ChevronDown size={16} />
        </div>
      ))}
      <div style={{ ...xy(539, 7), fontSize: 24 }}>A⁺ A⁻ Aa</div>
      <div style={{ ...xy(213, 52), ...center, gap: 25, fontSize: 23 }}>
        <b>B</b>
        <i>I</i>
        <u>U</u>
        <s>ab</s>
        <span>x²</span>
        <span>x₂</span>
        <Highlighter color="#b68916" size={22} />
        <span style={{ borderBottom: '3px solid #e44444' }}>A</span>
        <Ellipsis />
      </div>
      <div style={{ ...xy(677, 10, 1, 79), background: '#e5e6e8' }} />
      {[List, ListOrdered, IndentIncrease, Pilcrow, AlignLeft, AlignCenter, AlignRight, AlignJustify].map(
        (Icon, i) => (
          <div
            key={i}
            style={{
              ...xy(703 + (i % 4) * 52, 8 + Math.floor(i / 4) * 43, 39, 36),
              ...center,
              borderRadius: 5,
              background: i === 4 ? '#e2ebfe' : 'transparent',
            }}
          >
            <Icon size={25} strokeWidth={1.6} />
          </div>
        )
      )}
      {['正文', '标题 1', '标题 2', '标题 3'].map((s, i) => (
        <div
          key={i}
          style={{
            ...xy(938 + i * 122, 12, 115, 73),
            ...center,
            border: '1.5px solid ' + (i ? '#e9eaed' : '#5a92f7'),
            borderRadius: 6,
            color: i ? '#23436f' : ink,
            fontSize: [20, 28, 24, 21][i],
            fontWeight: i ? 600 : 400,
          }}
        >
          {s}
        </div>
      ))}
      {[Search, TextCursorInput, Grid2X2].map((Icon, i) => (
        <div
          key={i}
          style={{ ...mid(1492 + 74 * i, 48), ...center, flexDirection: 'column', fontSize: 17, gap: 8 }}
        >
          <Icon size={30} color="#52698a" strokeWidth={1.6} />
          {['查找', '选择', '排版'][i]}
        </div>
      ))}
    </div>
  );
}
export function LinkMathRibbon({ hover = '', press = 0 }: { hover?: string; press?: number }) {
  return (
    <div style={{ ...xy(0, 0, 1700, 107), background: 'white' }}>
      {['insert', 'toggle'].map((key, i) => (
        <div
          data-hit={key}
          key={i}
          style={{
            ...mid(i ? 307 : 107, 41, scale(1 - (hover === key ? press : 0) * 0.036)),
            width: i ? 225 : 133,
            height: 76,
            ...center,
            flexDirection: 'column',
            gap: 4,
            borderRadius: 9,
            background: hover === key ? (press > 0.3 ? '#c7dafa' : '#e7effd') : 'transparent',
            color: hover === key ? '#1559c5' : '#2d3440',
            fontWeight: 500,
            fontSize: 21,
          }}
        >
          {i ? (
            <ArrowRightLeft size={34} color="#2764bc" strokeWidth={1.8} />
          ) : (
            <SquareFunction size={33} color="#336ec3" strokeWidth={1.65} />
          )}
          {i ? 'LaTeX ⇄ MathType' : '插入公式'}
        </div>
      ))}
      <div style={{ ...mid(228, 92), fontSize: 16, color: '#747681' }}>公式</div>
      <div style={{ ...xy(449, 9, 1, 86), background: '#e5e7ed' }} />
    </div>
  );
}
export function WPSWriterSimulation({
  active,
  children,
  hover = '',
  press = 0,
  section = 2,
}: {
  active: boolean;
  children?: ReactNode;
  hover?: string;
  press?: number;
  section?: number;
}) {
  const tabs = ['开始', '插入', '页面', '引用', '审阅', '视图', '工具', '特色功能', 'LinkMath'];
  return (
    <MacOSWindow x={110} y={58} w={1700} h={964} style={{ background: '#edf0f4' }}>
      <div
        style={{
          ...xy(0, 0, 1700, 65),
          background: 'linear-gradient(#fafbfc,#f2f4f7)',
          borderBottom: '1px solid #dfe1e8',
        }}
      >
        <div style={xy(29, 25)}>{lights()}</div>
        {[Save, Undo2, Redo2, Printer].map((Icon, i) => (
          <Icon
            key={i}
            size={23}
            style={{ ...xy(159 + 44 * i, 21), color: i === 2 ? '#c3c6cc' : '#494d58' }}
            strokeWidth={1.6}
          />
        ))}
        <div
          style={{
            ...mid(850, 32),
            ...center,
            gap: 10,
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: '-.008em',
          }}
        >
          <FileText size={25} color="#3577dc" fill="#e3eeff" />
          自注意力机制研究.docx
          <ChevronDown size={17} color="#81848c" />
        </div>
        <div
          style={{
            ...xy(1482, 10, 131, 43),
            ...center,
            background: '#3479e5',
            color: 'white',
            borderRadius: 10,
            fontSize: 19,
            gap: 10,
          }}
        >
          <Share size={19} />
          分享
        </div>
        <Ellipsis size={26} style={xy(1643, 20)} />
      </div>
      <div style={{ ...xy(0, 65, 1700, 53), background: 'white', fontSize: 21 }}>
        <div style={{ ...mid(79, 27), ...center, gap: 9 }}>
          <Menu size={23} />
          文件
        </div>
        <div style={{ ...xy(135, 15, 1, 24), background: '#dfe1e6' }} />
        {tabs.map((tab, i) => {
          const picked = i === (active ? 8 : 0),
            h = i === 8 && hover === 'tab';
          return (
            <div
              key={tab}
              style={{
                ...mid([198, 275, 352, 429, 506, 583, 660, 765, 902][i], 27),
                ...center,
                width: i === 8 ? 130 : i === 7 ? 110 : 63,
                height: 46,
                borderRadius: 8,
                fontWeight: picked ? 600 : 480,
                background: h ? '#edf2fd' : '',
                color: picked ? '#276bd1' : '#383a43',
              }}
            >
              {tab}
              {picked && (
                <div style={{ ...xy(8, 44), right: 8, height: 4, borderRadius: 3, background: '#3278e9' }} />
              )}
            </div>
          );
        })}
        <div
          style={{
            ...xy(1388, 9, 246, 36),
            ...center,
            gap: 11,
            fontSize: 17,
            color: '#818592',
            background: '#f4f5f7',
            borderRadius: 10,
          }}
        >
          <Search size={18} />
          搜索功能和帮助
        </div>
      </div>
      <div
        style={{ ...xy(0, 118, 1700, 107), boxShadow: '0 2px 4px #25345910', borderTop: '1px solid #eff0f3' }}
      >
        {active ? <LinkMathRibbon hover={hover} press={press} /> : <HomeTools />}
      </div>
      <div
        style={{
          ...xy(92, 249, 1516, 770),
          boxShadow: '0 0 0 1px #161d290d,0 2px 10px #20273c09',
          background: 'white',
        }}
      />
      <div style={{ ...xy(-110, -58, 1920, 1080) }}>{children}</div>
      <div
        style={{
          ...xy(0, 922, 1700, 42),
          background: '#fafbfc',
          borderTop: '1px solid #e0e2e9',
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          fontSize: 16,
          gap: 24,
          color: '#636673',
        }}
      >
        <span>第 {section} 页，共 3 页</span>
        <span>中文（中国）</span>
        <div style={{ flex: 1 }} />
        <BookOpen size={19} />
        <FileText size={19} color="#276bd1" />
        <span>125%</span>
        <Minus size={17} />
        <div style={{ width: 109, height: 3, borderRadius: 8, background: '#c4c9d3' }}>
          <div
            style={{
              position: 'relative',
              left: 47,
              top: -5,
              width: 13,
              height: 13,
              borderRadius: 12,
              background: '#387de1',
            }}
          />
        </div>
        <Plus size={17} />
      </div>
    </MacOSWindow>
  );
}
