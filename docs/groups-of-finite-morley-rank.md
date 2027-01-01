# 유한 Morley 위수 군

# 개요

**유한 Morley 위수 군(group of finite Morley rank)** 은 차원에 해당하는 크기인 Morley 위수(Morley rank)가 유한한, 논리식으로 정의되는 [군](groups.md)이다. 유한군에서는 부분군의 내림 사슬이 원소 개수가 줄어 멈추지만, 무한군에서는 개수가 줄지 않아 사슬이 멈추는지를 개수로 판정할 수 없다. 유한 Morley 위수 군에서는 개수 대신 위수와 Morley 정도(Morley degree)로 크기를 재어 정의 가능 부분군의 내림 사슬이 멈추게 하고, [대수군](algebraic-groups.md)의 차원 논증을 Zariski 위상(Zariski topology) 없이 쓴다.

# 직관

유한군에서 부분군의 내림 사슬은 원소 개수가 줄어들어 멈추지만, 무한군에서는 개수가 줄지 않는다. 아래에서 $\mathrm{rk}\thinspace A$ 는 정의 가능 집합 $A$ 의 Morley 위수이고, $\lbrack G:H\rbrack$ 는 $G$ 에서 부분군 $H$ 의 지표(index), 곧 잉여류의 개수다.

정의 가능한 부분군 $H$ 의 잉여류 $gH$ 는 $x\mapsto gx$ 로 $H$ 와 일대일 대응하고 이 대응이 정의 가능하므로 $\mathrm{rk}\thinspace gH=\mathrm{rk}\thinspace H$ 이며, 잉여류들은 서로 겹치지 않는다. 잉여류가 무한히 많으면 위수 $\mathrm{rk}\thinspace H$ 인 집합이 $G$ 안에 겹치지 않게 무한히 많고, 위수는 그런 집합이 무한히 많을 때 한 단계 올라가도록 정의하므로 $\mathrm{rk}\thinspace G\ge\mathrm{rk}\thinspace H+1$ 이다.

잉여류가 유한개면 $G$ 가 위수 $\mathrm{rk}\thinspace H$ 인 조각 유한개의 합집합이어서 $\mathrm{rk}\thinspace G=\mathrm{rk}\thinspace H$ 이다. 위수가 최대인 조각으로 쪼갤 수 있는 최대 개수를 Morley 정도 $\deg$ 라 하면, 잉여류들이 서로소이고 모두 $H$ 와 같은 위수와 정도를 가지므로 다음이 성립한다.

$$
\deg G=\lbrack G:H\rbrack\cdot\deg H
$$

그래서 정의 가능한 부분군 $H\lt G$ 로 내려가면 쌍 $(\mathrm{rk},\deg)$ 가 사전식 순서로 줄어든다. 지표가 무한하면 위수가 줄고, 지표가 유한하면 위수가 같고 정도가 줄어든다. 자연수 쌍의 사전식 순서에는 무한 감소열이 없으므로 정의 가능한 부분군의 내림 사슬은 유한하다. 지표가 유한한 정의 가능 부분군 둘의 교집합도 지표가 유한하므로, 지표가 유한한 정의 가능한 부분군 가운데 가장 작은 것이 하나 있다. 그것이 연결 성분(connected component) $G^\circ$ 이고, 대수군에서 항등원을 포함하는 Zariski 연결 성분이 하던 자리에 놓인다.

# 정의

## 유한 Morley 위수 군

정의 가능한 군 $G$ 의 바탕집합의 Morley 위수(Morley rank)가 유한한 자연수이면 $G$ 를 유한 Morley 위수 군이라 한다. 군 언어에 다른 구조가 붙어 있으면 정의 가능 집합을 그 언어 전체에서 세고, 위수도 거기서 잰다.

$\mathrm{rk}$ 는 [안정 이론](stable-theories.md)의 Morley 위수이고, 대수적으로 닫힌 체에서는 정의 가능 집합의 Zariski 폐포(Zariski closure)의 차원과 같다.

유한군은 위수 $0$ 이다. 체 $(\mathbb C,+,\cdot)$ 에서 덧셈군 $(\mathbb C,+)$ 는 위수 $1$ 이고, $\mathrm{GL}\_2(\mathbb C)$ 는 [행렬](matrices.md) 성분 네 개로 정의되는 Zariski 열린집합이므로 위수 $4$ 다.

## 위수 공리

[모형론](model-theory.md)의 위수 대신 다음 네 조건을 만족하는 함수 $\mathrm{rk}$ 를 공리로 두어도 같은 부류가 나온다. $\mathrm{rk}$ 는 공집합이 아닌 정의 가능 집합에 자연수를 준다[^1].

- 단조(monotonicity). $\mathrm{rk}\thinspace A\ge n+1$ 인 것과 $A$ 안에 위수 $\ge n$ 인 정의 가능 부분집합이 겹치지 않게 무한히 많은 것이 같다.
- 정의 가능성(definability). 정의 가능한 $f\colon A\to B$ 에 대해 $\lbrace b\in B:\mathrm{rk}\thinspace f^{-1}(b)=n\rbrace$ 이 정의 가능하다.
- 덧셈(additivity). 정의 가능한 전사 $f\colon A\to B$ 의 모든 섬유가 위수 $n$ 이면 $\mathrm{rk}\thinspace A=\mathrm{rk}\thinspace B+n$ 이다.
- 유계(elimination of infinite quantifiers). 정의 가능한 $f\colon A\to B$ 의 섬유가 모두 유한이면 섬유의 크기에 상한이 있다.

이 공리계를 만족하는 군을 랭크된 군(ranked group)이라 한다. 위수의 값만 쓰는 논증은 이 공리계에서 그대로 성립한다.

## Morley 정도

$\mathrm{rk}\thinspace A=n$ 일 때 $A$ 를 위수 $n$ 인 정의 가능 부분집합들로 겹치지 않게 쪼갠 조각의 최대 개수를 $A$ 의 **Morley 정도(Morley degree)** 라 한다. 유한 Morley 위수에서는 이 개수가 항상 유한하다. $\mathbb C^2$ 에서 $y(y-1)=0$ 이 정의하는 집합은 위수 $1$ 인 직선 두 개의 합집합이므로 위수 $1$, 정도 $2$ 다.

## 연결 성분

$G^\circ$ 는 잉여류가 유한개인 정의 가능한 부분군 전부의 교집합이다. 내림 사슬 조건으로 이 교집합이 유한 교집합과 같으므로 $G^\circ$ 는 정의 가능하고, 잉여류가 유한개이며 정규다. $G=G^\circ$ 인 군을 **연결(connected)** 이라 한다. 이 예는 체 $(\mathbb C,+,\cdot)$ 에 두 점 집합 $\mathbb Z/2$ 를 곁들인 구조에서 정의된다. $G=\mathbb C\times\mathbb Z/2$ 이면 $G^\circ=\mathbb C\times\lbrace 0\rbrace$ 이고, $G$ 는 위수 $1$, 정도 $2$ 이며 연결이 아니다. 직관 절의 식 $\deg G=\lbrack G:G^\circ\rbrack\cdot\deg G^\circ$ 에서 정의 가능 군이 연결인 것은 Morley 정도가 $1$ 인 것과 같다.

# 성질

## 내림 사슬 조건

유한 Morley 위수 군에서 정의 가능한 부분군은 내림 사슬 조건(descending chain condition)을 만족한다. 곧 정의 가능한 부분군의 내림 사슬은 유한하다[^7].

증명의 요지는 직관 절의 계산이다. 부분군을 내려갈 때 쌍 (위수, 정도)가 사전식 순서로 줄고, 자연수 쌍에는 무한 감소열이 없으므로 사슬이 멈춘다.

임의의 부분집합 $X\subseteq G$ 에 대해 중심화군(centralizer) $C_G(X)=\bigcap_{x\in X}C_G(x)$ 를 본다. 각 $C_G(x)$ 는 정의 가능하고, 유한 교집합들의 내림 사슬이 멈추므로 $C_G(X)=C_G(X_0)$ 인 유한 부분집합 $X_0$ 이 있다. 그래서 $C_G(X)$ 는 정의 가능하다. 유한 생성이 아닌 군에서도 중심화군을 유한개의 원소로 잡을 수 있다.

## 불가분성 정리

$1\in X$ 인 정의 가능 집합 $X$ 가 **불가분(indecomposable)** 이라 함은, 정의 가능한 부분군 $H$ 의 잉여류 유한개가 $X$ 를 덮으면 $X\subseteq H$ 라는 것이다.

[Zilber 불가분성 정리](zilber-indecomposability.md)는 다음이다. $\lbrace X_i\rbrace\_{i\in I}$ 가 모두 $1$ 을 포함하는 불가분 집합이면 이들이 생성하는 부분군 $\langle X_i:i\in I\rangle$ 는 정의 가능하고 연결이며, 유한 곱 $X\_{i_1}^{\pm 1}\cdots X\_{i_k}^{\pm 1}$ 하나와 같다[^3][^7].

대수군에서 기약 집합족이 생성하는 부분군이 닫힌 연결 부분군이라는 사실의 자리에 이 정리가 들어간다. 연결 군 $G$ 와 원소 $h$ 에 대해 교환자(commutator) 집합 $\lbrace\lbrack g,h\rbrack:g\in G\rbrace$ 는 연결 군 $G$ 의 정의 가능한 상이므로 불가분이다. 정의 가능한 부분군 $H$ 의 $h$ 마다 이 집합을 모아 정리를 쓰면 $\lbrack G,H\rbrack$ 가 정의 가능하고 연결임을 얻는다.

## 체의 대수적 닫힘

유한 Morley 위수의 무한 체는 대수적으로 닫혀 있다(Macintyre)[^2].

증명은 다섯 단계다[^7]. 체 $K$ 의 덧셈군의 연결 성분은 $0$ 아닌 원소의 곱셈 아래 불변이라 $K$ 의 이데알이므로 $K$ 전체이고, $K$ 는 정도 $1$ 이다. $x\mapsto x^n$ 은 $K^\times$ 위에서 섬유가 유한하므로 위수 논법으로 그 상이 $K^\times$ 와 위수가 같고, 정도 $1$ 이므로 전사다. 표수가 $p$ 이면 [Artin–Schreier 이론](artin-schreier-theory.md)의 사상 $x\mapsto x^p-x$ 도 같은 논법으로 전사다. $K$ 의 유한 확대는 $K$ 위의 유한 차원 대수로서 $K$ 안에 해석되므로 같은 성질을 갖는다. 그러면 Galois 이론으로 $K$ 에는 진확대가 없다.

유한 Morley 위수 군 안에 해석되는 체가 나오면 그 체는 자동으로 대수적으로 닫혀 있다. 대수군을 결론으로 얻는 논증이 이 단계를 쓴다.

## 작은 위수의 분류

연결 유한 Morley 위수 군의 위수가 $1$ 이면 아벨군이고, $2$ 이면 [가해군](solvable-groups.md)이다[^4][^8]. 위수 $3$ 의 단순군은 대수적으로 닫힌 체 $K$ 위의 $\mathrm{PSL}\_2(K)$ 이거나 [나쁜 군](bad-groups.md)이다[^4][^8]. 연결 비가해 군이 모두 단순한 것은 아니다. 예를 들어 표수가 $2$ 가 아니면 $\mathrm{SL}\_2(K)$ 는 연결, 위수 $3$, 비가해(non-solvable)이지만 중심 $\lbrace\pm 1\rbrace$ 을 가져 단순하지 않다.

위수 $1$ 은 [강최소 군](strongly-minimal-groups.md)이므로 Reineke 정리가 아벨성을 준다. 나쁜 군은 정의 가능한 연결 가해 부분군이 모두 멱영(nilpotent)인 연결 비가해 군이다.

위수 $3$ 의 나쁜 군은 없다(Frécon)[^5].

따라서 위수 $3$ 의 단순 유한 Morley 위수 군은 $\mathrm{PSL}\_2(K)$ 다[^5]. 위수 $3$ 을 넘는 나쁜 군이 있는지는 알려져 있지 않다[^6].

# 활용

## Cherlin–Zilber 추측

[Cherlin–Zilber 추측](cherlin-zilber-conjecture.md)은 단순 무한 유한 Morley 위수 군이 대수적으로 닫힌 체 위의 대수군이라는 추측이다[^6].

[유한 단순군 분류](finite-simple-groups.md)가 Sylow $2$ 부분군의 구조로 경우를 가르듯이, 이 추측의 연구도 [Sylow 정리](sylow-theorems.md)의 Sylow $2$ 부분군의 구조로 짝수형(even type), 혼합형(mixed type), 홀수형(odd type), 퇴화형(degenerate type)을 가른다. 짝수형은 해결되었고, 혼합형은 배제되었다[^9].

Sylow $2$ 부분군이 무한이고 지수가 유계인 단순 무한 유한 Morley 위수 군은 표수 $2$ 의 대수적으로 닫힌 체 위의 [Chevalley 군](chevalley-groups.md)이다(Altınel–Borovik–Cherlin)[^6].

## Zilber 삼분법의 군 단계

[군 배치 정리](group-configuration.md)는 유한 Morley 위수 이론의 배치에서 위수 $1$ 인 정의 가능 군을 해석한다. 그 군을 강최소 군으로 다루는 논증은 이 문서의 연결 성분과 내림 사슬 조건을 쓴다.

[Zilber 삼분법](zilber-trichotomy.md)의 셋째 경우에서 나오는 체는 해석된 유한 Morley 위수 체이므로, 위의 체의 대수적 닫힘(Macintyre)으로 대수적으로 닫혀 있다.

## 안정군 이론의 기준 사례

연결 성분을 쓰는 안정군의 논증은 유한 Morley 위수에서 먼저 정리되었다. 안정군에서는 사슬 조건이 같은 논리식 $\varphi$ 로 균등하게 정의되는 부분군에 대한 Baldwin–Saxl 조건으로 약해진다. 그런 부분군들의 교집합은 크기가 유계인 부분교집합과 같다[^10]. 연결 성분도 지표가 유한한 정의 가능 부분군 전체의 교집합 $G^0$ 이 되고, 이것은 정의 가능하지 않을 수 있으나 타입으로 정의 가능(type-definable)하다[^10].

[^1]: A. Borovik, A. Nesin, *Groups of Finite Morley Rank*, Oxford Logic Guides **26**, Oxford University Press (1994), 4 장(공리계의 서술). 공리계는 A. Borovik, B. Poizat, *Simple groups of finite Morley rank without nonnilpotent connected subgroups*(1990)에서 나왔다.
[^2]: A. Macintyre, *On ω₁-categorical theories of fields*, Fund. Math. **71** (1971), 1–25.
[^3]: B. Zilber, *Groups and rings whose theory is categorical*, Fund. Math. **95** (1977), 173–188.
[^4]: G. Cherlin, *Groups of small Morley rank*, Ann. Math. Logic **17** (1979), 1–28.
[^5]: O. Frécon, *Simple groups of Morley rank 3 are algebraic*, J. Amer. Math. Soc. **31** (2018), 643–659, DOI 10.1090/jams/892.
[^6]: T. Altınel, A. Borovik, G. Cherlin, *Simple Groups of Finite Morley Rank*, Math. Surveys Monogr. **145**, AMS(American Mathematical Society) (2008), ISBN 978-0-8218-4305-5. 추측의 진술과 짝수형 정리가 서론에 있고, 나쁜 군의 존재가 미해결이라는 것도 같은 자리에 있다.
[^7]: Ziegler 의 안정군 강의록, https://home.mathematik.uni-freiburg.de/ziegler/skripte/stabgrup.pdf
[^8]: Deloro 의 유한 Morley 위수 군 강의 자료, https://personalpages.manchester.ac.uk/staff/mike.prest/DeloroTutorial.pdf
[^9]: Cherlin 의 짝수형 정리 페이지, https://sites.math.rutgers.edu/~cherlin/Eventype
[^10]: Chernikov 의 군과 모형론 강의록, 정리 3.6, 정의 3.10, https://www.math.ucla.edu/~chernikov/teaching/18S-MATH223M/GroupsModelTheoryNotes.pdf

# 연관 문서

## 선수지식

- [대수군](algebraic-groups.md)
- [강최소 군](strongly-minimal-groups.md)

## 더 알아보기

- [Zilber 불가분성 정리](zilber-indecomposability.md)
- [나쁜 군](bad-groups.md)

#logic #foundations #algebra #group_theory
