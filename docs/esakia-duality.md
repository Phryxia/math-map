# Esakia 쌍대성

# 개요

**Esakia 쌍대성(Esakia duality)** 은 [Heyting 대수](heyting-algebras.md)의 범주와 Esakia 공간의 범주 사이의 쌍대 동치다[^1][^2]. 유한 Heyting 대수는 유한 부분순서, 곧 유한 Kripke 프레임의 위로 닫힌 집합 격자로 되찾을 수 있다. 무한 Heyting 대수에서는 [Priestley 쌍대성](priestley-duality.md)이 격자 부분을 순서 위상 공간으로 바꿔 준다. 하지만 Priestley 공간의 열린닫힌 위로 닫힌 집합들이 언제나 함의를 갖지는 않는다. Esakia 공간은 함의가 늘 있는 Priestley 공간이고, Esakia 쌍대성은 Heyting 대수와 그 공간을 한 쌍으로 묶는다.

# 직관

부분순서 $(X,\le)$ 의 위로 닫힌 집합 $U,V$ 사이의 함의는, $U$ 와 만나도 $V$ 를 벗어나지 않는 위로 닫힌 집합 가운데 가장 큰 것이다. 점 $x$ 가 거기 들어가려면 $x$ 위의 점 가운데 $U$ 에 든 것이 모두 $V$ 에 들어야 한다. $x$ 위에 $U\setminus V$ 의 점이 있다는 것은 $x$ 가 $U\setminus V$ 의 아래쪽 닫힘 $\downarrow(U\setminus V)$ 에 든다는 것이므로 다음이 나온다.

$$
U\to V=X\setminus\downarrow(U\setminus V)
$$

Priestley 공간에서는 함의도 열린닫힌 위로 닫힌 집합이어야 한다. $U$, $V$ 가 열린닫힌 집합이면 $U\setminus V$ 도 열린닫힌 집합이다. 그러니 열린닫힌 집합의 아래쪽 닫힘이 다시 열린닫힌 집합이면 함의가 언제나 있다.

이 조건이 없으면 함의가 없을 수 있다. $X=\mathbb N\cup\lbrace\infty\rbrace$ 에 $\mathbb N$ 의 [한 점 콤팩트화](one-point-compactification.md)의 위상을 주고, 순서는 $\infty\le 0$ 하나만 둔다.

- 열린닫힌 집합은 $\mathbb N$ 의 유한 부분집합과, $\infty$ 를 담은 여유한 집합이다.
- 이 공간은 Priestley 분리 공리를 만족한다. 점 $n\in\mathbb N$ 을 담고 다른 점을 담지 않는 $\lbrace n\rbrace$ 이 열린닫힌 위로 닫힌 집합이고, $\infty$ 와 $n\ge 1$ 은 $X\setminus\lbrace n\rbrace$ 이 가른다.
- $U=\lbrace 0\rbrace$, $V=\varnothing$ 이면 $\downarrow\lbrace 0\rbrace=\lbrace 0,\infty\rbrace$ 이고, 그 여집합 $\lbrace 1,2,3,\dots\rbrace$ 은 열려 있지만 닫혀 있지 않다.
- 실제로 $\lbrace 0\rbrace$ 과 만나지 않는 열린닫힌 위로 닫힌 집합은 $\infty$ 를 담지 못하므로 $\lbrace 1,2,3,\dots\rbrace$ 의 유한 부분집합뿐이고, 그 가운데 가장 큰 것이 없다.

그래서 이 공간이 나타내는 분배격자에는 $\lbrace 0\rbrace\to\varnothing$ 이 없고, 이 격자는 Heyting 대수가 아니다.

# 정의

Priestley 공간 $(X,\tau,\le)$ 에서 모든 열린닫힌 집합 $C$ 의 아래쪽 닫힘 $\downarrow C$ 가 다시 열린닫힌 집합이면 $X$ 를 **Esakia 공간(Esakia space)** 이라 한다[^1].

순서를 보존하는 사상 $f\colon X\to Y$ 가 다음을 만족하면 **유계 사상(bounded morphism)** 이라 한다.

- $f(x)\le y$ 이면 $x\le x'$ 이고 $f(x')=y$ 인 $x'$ 이 있다.

Esakia 공간 사이의 연속인 유계 사상을 **Esakia 사상(Esakia morphism)** 이라 한다[^1].

Heyting 대수 $H$ 의 소 필터 전체 $X$ 에 Priestley 쌍대성과 같은 순서와 위상을 준다. 곧 포함관계로 순서를 주고, $\varphi(a)=\lbrace x\in X:a\in x\rbrace$ 들과 그 여집합들이 생성하는 위상을 준다[^2]. **Esakia 쌍대성** 은 다음 두 진술이다.

- $\varphi$ 는 $H$ 에서 $X$ 의 열린닫힌 위로 닫힌 집합 전체가 이루는 Heyting 대수로 가는 Heyting 대수 동형이다[^2].
- Heyting 대수와 Heyting 대수 준동형의 범주는 Esakia 공간과 Esakia 사상의 범주와 쌍대 동치다[^2].

Leo Esakia 가 1974 년 논문 "Topological Kripke models" 에서 이 공간을 도입했다[^1][^2].

직관 절의 공간은 Priestley 공간이지만 Esakia 공간이 아니다. 열린닫힌 집합 $\lbrace 0\rbrace$ 의 아래쪽 닫힘 $\lbrace 0,\infty\rbrace$ 가 열려 있지 않기 때문이다.

# 성질

## 함의의 계산

Esakia 공간의 열린닫힌 위로 닫힌 집합 $U,V$ 에서 $U\to V=X\setminus\downarrow(U\setminus V)$ 다. 직관 절의 논증대로 이 집합은 $U$ 와 만나 $V$ 를 넘지 않는 위로 닫힌 집합 가운데 가장 크고, Esakia 조건으로 열린닫힌 집합이다. Heyting 대수 문서의 상향닫힌 집합 격자에서 쓴 함의와 같은 식이다.

## 유계 사상이 필요한 까닭

Esakia 사상 $f\colon X\to Y$ 의 역상은 $Y$ 의 열린닫힌 위로 닫힌 집합을 $X$ 의 것으로 보낸다. 이 역상이 함의를 보존하려면 유계 조건이 있어야 한다.

- 순서 보존만으로 $f^{-1}(U\to V)\subseteq f^{-1}U\to f^{-1}V$ 가 나온다. $f(x)\in U\to V$ 이고 $x\le x'$, $f(x')\in U$ 이면 $f(x)\le f(x')$ 이므로 $f(x')\in V$ 이다.
- 거꾸로 $x\in f^{-1}U\to f^{-1}V$ 이고 $f(x)\le y$, $y\in U$ 라 하자. 유계 조건으로 $x\le x'$, $f(x')=y$ 인 $x'$ 을 잡으면 $x'\in f^{-1}U$ 이므로 $x'\in f^{-1}V$ 이고 $y\in V$ 다. 그래서 $f(x)\in U\to V$ 다.

순서만 보존하고 유계 조건이 없으면 역상은 격자 준동형이지만 함의를 보존하지 않을 수 있다.

## 유한한 경우

유한 부분순서에 이산 위상을 주면 모든 부분집합이 열린닫힌 집합이므로 Esakia 조건이 저절로 성립한다. 그래서 유한 Heyting 대수는 유한 부분순서의 위로 닫힌 집합 격자와 동형이고, 이 부분순서가 [Kripke 의미론](kripke-semantics.md)의 유한 Kripke 프레임이다. Heyting 대수 문서가 유한 Kripke 프레임과 유한 Heyting 대수를 서로 번역한 것이 이 경우다.

## 스펙트럼 공간으로 쓰는 판

Esakia 쌍대성은 스펙트럼 공간으로도 적을 수 있다. 그때 Heyting 대수의 범주와 쌍대 동치인 공간을 Heyting 공간이라 한다[^2].

# 활용

- 직관주의 명제논리의 대수 모형인 Heyting 대수를 위상을 붙인 Kripke 프레임으로 바꿔, 대수의 질문을 순서 공간의 질문으로 다룬다. 논문 제목 "Topological Kripke models" 가 이 관점을 가리킨다[^2].
- Priestley 쌍대성으로 얻은 공간이 Heyting 대수에서 왔는지를 공간 위에서 판정한다. 직관 절의 공간처럼 열린닫힌 집합의 아래쪽 닫힘이 열리지 않으면 그 격자는 Heyting 대수가 아니다.

[^1]: "Esakia space", Wikipedia, https://en.wikipedia.org/wiki/Esakia_space. 열린닫힌 집합의 아래쪽 닫힘이 열린닫힌 Priestley 공간으로서의 정의, 연속인 유계 사상으로서의 Esakia 사상, Heyting 대수와의 쌍대 동치, Leo Esakia 의 1974 년 도입을 다룬다.
[^2]: "Esakia duality", Wikipedia, https://en.wikipedia.org/wiki/Esakia_duality. Heyting 대수의 소 필터 공간과 그 위상, φ 가 열린닫힌 위로 닫힌 집합의 Heyting 대수로 가는 동형이라는 것, Heyting 대수 준동형과 Esakia 사상으로 쓴 쌍대 동치, 스펙트럼 공간으로 쓴 판과 Heyting 공간, Esakia 의 1974 년 논문 "Topological Kripke models" 를 다룬다.

# 연관 문서

## 선수지식

- [Heyting 대수](heyting-algebras.md)
- [Priestley 쌍대성](priestley-duality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#order_theory #logic #topology
