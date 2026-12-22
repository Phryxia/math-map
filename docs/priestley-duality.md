# Priestley 쌍대성

# 개요

**Priestley 쌍대성(Priestley duality)** 은 유계 분배격자의 범주와 Priestley 공간의 범주 사이의 쌍대 동치다[^1][^3]. 유한 분배격자는 [순서론의 격자](order-lattices.md)의 Birkhoff 표현 정리로 유한 부분순서 하나와 짝지어진다. 격자가 무한이면 부분순서만으로는 격자를 되찾지 못한다. 부분순서의 위로 닫힌 집합이 격자의 원소보다 훨씬 많아지기 때문이다. Priestley 쌍대성은 부분순서에 위상을 더하고, 위로 닫힌 집합 가운데 열린닫힌 것만 세어 격자를 되찾는다. 격자가 [Boole 대수](boolean-algebras.md)이면 순서가 사라지고 Stone 쌍대성이 된다[^2].

# 직관

격자 $L$ 의 부분집합 $F$ 가 공집합도 $L$ 전체도 아니고, 위로 닫혀 있고, $a,b\in F$ 이면 $a\land b\in F$ 이며, $a\lor b\in F$ 이면 $a\in F$ 이거나 $b\in F$ 일 때 $F$ 를 **소 필터(prime filter)** 라 한다. 격자의 원소 $a$ 마다 $a$ 를 담은 소 필터의 집합 $\varphi(a)$ 를 놓고, 소 필터들을 포함관계로 순서 지은 집합 $X$ 에서 $L$ 을 다시 읽어 낸다.

세 원소 사슬 $0\lt a\lt 1$ 에서 시작한다. 필터는 $\lbrace 1\rbrace$, $\lbrace a,1\rbrace$, $L$ 이고 $L$ 은 빼야 한다. 사슬에서 $x\lor y$ 는 둘 가운데 큰 쪽이므로 $x\lor y\in F$ 이면 큰 쪽이 $F$ 에 들어 있어 두 필터가 모두 소 필터다. $p=\lbrace 1\rbrace$, $q=\lbrace a,1\rbrace$ 로 두면 $X=\lbrace p,q\rbrace$ 이고 $p\subseteq q$ 다.

- $\varphi(0)=\varnothing$, $\varphi(a)=\lbrace q\rbrace$, $\varphi(1)=\lbrace p,q\rbrace$ 이다.
- $X$ 의 위로 닫힌 부분집합은 $\varnothing$, $\lbrace q\rbrace$, $\lbrace p,q\rbrace$ 셋이다. $\lbrace p\rbrace$ 는 $p\subseteq q$ 인데 $q$ 를 빼므로 위로 닫히지 않았다.
- 그래서 위로 닫힌 부분집합들은 포함관계로 세 원소 사슬을 이루고, $\varphi$ 가 $L$ 과 이 사슬을 잇는다.

순서가 하는 일은 $\lbrace p\rbrace$ 를 거르는 것이다. 순서를 잊으면 $X$ 의 부분집합이 넷이 되어 $L$ 보다 많다.

무한 격자에서는 순서만으로 모자란다. $\mathbb N$ 의 유한 부분집합과 여유한 부분집합으로 된 Boole 대수 $B$ 를 보자. Boole 대수에서는 $x\lor\neg x=1$ 이므로 소 필터가 $x$ 와 $\neg x$ 가운데 하나를 꼭 담고, 그래서 초필터(ultrafilter)와 같다. 유한집합을 담은 초필터는 그 집합이 한원소 집합들의 합이므로 어떤 $\lbrace k\rbrace$ 를 담고, $k$ 를 담은 집합 전체 $U_k$ 와 같다. 유한집합을 담지 않은 초필터는 모든 여유한 집합을 담으므로 여유한 집합 전체 $U_\infty$ 다. 초필터끼리는 포함관계가 없으므로 $X$ 의 모든 부분집합이 위로 닫혀 있다. $X$ 가 가산 무한이니 위로 닫힌 부분집합은 비가산 개이고, $B$ 의 원소는 가산 개뿐이다.

위상이 이 차이를 메운다. $\varphi(\lbrace k\rbrace)=\lbrace U_k\rbrace$ 이고, 여유한 집합 $S$ 에서 $\varphi(S)$ 는 $k\in S$ 인 $U_k$ 들에 $U_\infty$ 를 더한 집합이다. $\varphi(a)$ 와 그 여집합들이 만드는 위상에서 열린닫힌 집합은 $U_k$ 유한 개의 집합과, $U_\infty$ 를 담고 $U_k$ 를 유한 개만 빼는 집합이다. 이것은 $\mathbb N$ 의 [한 점 콤팩트화](one-point-compactification.md)이고, 열린닫힌 집합이 $B$ 의 원소와 일대일로 맞는다.

# 정의

유계 분배격자 $L$ 의 소 필터 전체를 $X$ 라 하고 포함관계로 순서를 준다. $a\in L$ 에 대해 다음과 같이 둔다[^2].

$$
\varphi(a)=\lbrace x\in X: a\in x\rbrace
$$

$X$ 에는 $\varphi(a)$ 들과 그 여집합들이 생성하는 위상을 준다[^2].

순서 $\le$ 와 위상을 함께 가진 집합 $X$ 가 콤팩트이고 다음 **Priestley 분리 공리(Priestley separation axiom)** 를 만족하면 **Priestley 공간(Priestley space)** 이라 한다[^1][^3].

- $x\not\le y$ 이면 $x$ 를 담고 $y$ 를 담지 않는 열린닫힌 위로 닫힌 집합이 있다.

소 필터의 공간은 이 공리를 만족한다. $x\not\subseteq y$ 이면 $a\in x\setminus y$ 가 있고, $\varphi(a)$ 가 $x$ 를 담고 $y$ 를 담지 않는 열린닫힌 위로 닫힌 집합이다.

**Priestley 쌍대성** 은 다음 두 진술이다.

- $\varphi$ 는 $L$ 에서 $X$ 의 열린닫힌 위로 닫힌 집합들의 격자로 가는 격자 동형이다[^2].
- 이 대응은 유계 분배격자와 격자 준동형의 범주, Priestley 공간과 순서를 보존하는 연속 사상의 범주 사이의 쌍대 동치로 이어진다[^2][^3].

Hilary Priestley 가 1970 년과 1972 년 논문에서 이 공간을 도입했다[^1].

직관 절의 사슬에서 $X$ 는 두 점이고 위상은 이산이다. 열린닫힌 위로 닫힌 집합은 위로 닫힌 집합 셋이고, 이것이 $\varphi$ 의 상이다.

# 성질

## 사상의 방향

유계 격자 준동형 $h\colon L\to M$ 이 있으면 $M$ 의 소 필터 $y$ 의 역상 $h^{-1}(y)$ 는 $L$ 의 소 필터다. $h(1)=1\in y$ 이고 $h(0)=0\notin y$ 이므로 공집합도 전체도 아니고, $h$ 가 만남과 이음을 보존하므로 나머지 조건도 그대로 넘어온다. 그래서 $y\mapsto h^{-1}(y)$ 는 $M$ 의 공간에서 $L$ 의 공간으로 가는 순서 보존 사상이고, $\varphi(a)$ 의 역상이 $\varphi(h(a))$ 이므로 연속이다. 격자 사상과 공간 사상의 방향이 거꾸로 되어 쌍대 동치가 된다.

## 위상의 성질

Priestley 공간의 위상은 콤팩트 Hausdorff 이고 0 차원이다[^1]. 곧 Stone 공간이다. 서로 다른 두 점 $x,y$ 는 $x\not\le y$ 나 $y\not\le x$ 가운데 하나를 만족하므로, 분리 공리가 주는 열린닫힌 집합과 그 여집합이 두 점을 가른다.

## Boole 대수와 Stone 쌍대성

$L$ 이 Boole 대수이면 소 필터는 초필터이고 초필터는 극대 필터이므로, 서로 다른 두 소 필터 사이에 포함관계가 없다. 그러면 모든 부분집합이 위로 닫혀 있어 순서가 아무것도 거르지 않고, 열린닫힌 위로 닫힌 집합은 열린닫힌 집합 전체가 된다. Priestley 쌍대성은 이때 Boole 대수와 Stone 공간의 Stone 쌍대성과 같다[^2].

## 유한 격자와 Birkhoff 표현

모든 유한 부분순서는 Priestley 공간이다[^3]. 유한 공간은 Hausdorff 이면 이산이고, 이산 위상에서는 모든 부분집합이 열린닫힌 집합이므로 열린닫힌 위로 닫힌 집합은 위로 닫힌 집합 전체다. 그래서 유한 분배격자는 소 필터들의 부분순서의 위로 닫힌 집합 격자와 동형이다. 이것이 Birkhoff 표현 정리를 소 필터로 적은 것이다.

## 스펙트럼 공간

Priestley 공간의 위상을 열린 위로 닫힌 집합만 남겨 줄이면 스펙트럼 공간(spectral space)이 된다[^1][^2]. 분배격자의 소 필터에 그런 위상을 준 공간도 분배격자의 범주와 쌍대 동치를 이룬다[^2]. Priestley 쌍대성은 이 공간에서 줄였던 위상을 되살리고 대신 순서를 따로 들고 다닌다.

# 활용

- 분배격자의 질문을 순서 위상 공간의 질문으로 옮긴다. 직관 절처럼 격자가 Boole 대수인지 아닌지가 공간의 순서가 자명한지로 바뀐다.
- [Heyting 대수](heyting-algebras.md)도 유계 분배격자이므로 Priestley 공간을 가진다. 무한 Heyting 대수를 Kripke 프레임과 잇는 [Esakia 쌍대성](esakia-duality.md)은 이 공간 가운데 함의 연산을 담을 수 있는 것들로 세운다.
- 분배격자의 소 필터는 [소 아이디얼](prime-ideals.md)의 여집합이므로, 같은 공간을 소 아이디얼로 적을 수도 있다.

[^1]: "Priestley space", Wikipedia, https://en.wikipedia.org/wiki/Priestley_space. 순서와 위상을 함께 가진 공간으로서의 정의, Priestley 분리 공리, Priestley 공간이 Stone 공간이라는 것, 유계 분배격자와의 쌍대성, 스펙트럼 공간과의 관계, Priestley 의 1970 년과 1972 년 논문을 다룬다.
[^2]: "Duality theory for distributive lattices", Wikipedia, https://en.wikipedia.org/wiki/Duality_theory_for_distributive_lattices. 소 필터의 공간과 그 위의 두 위상, 사상 φ 가 열린닫힌 위로 닫힌 집합의 격자로 가는 동형이라는 것, 분배격자와 Priestley 공간과 스펙트럼 공간 사이의 쌍대 동치, Stone 쌍대성의 일반화를 다룬다.
[^3]: "Priestley space", nLab, https://ncatlab.org/nlab/show/Priestley+space. 콤팩트 순서 공간과 분리 공리로 쓴 정의, Priestley 공간의 범주가 분배격자 범주의 반대 범주라는 것, 유한 부분순서가 Priestley 공간이라는 것을 다룬다.

# 연관 문서

## 선수지식

- [Boole 대수](boolean-algebras.md)

## 더 알아보기

- [Esakia 쌍대성](esakia-duality.md)

#order_theory #topology #logic
