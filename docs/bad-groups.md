# 나쁜 군

# 개요

**나쁜 군(bad group)** 은 연결 비가해 [유한 Morley 위수 군](groups-of-finite-morley-rank.md) 가운데 [행렬](matrices.md)의 군이라면 반드시 가질 특정한 부분군을 갖지 않는 군이다. [행렬식](determinants.md)이 $1$ 인 $2\times 2$ 행렬의 군에는 상삼각행렬 전체라는 부분군이 있고, 주어진 군이 행렬의 군인지 판정하는 논증은 이런 부분군을 찾는 데서 시작한다. 그런 부분군이 없는 군을 나쁜 군으로 따로 떼어 두고, Morley 위수가 작은 경우에는 나쁜 군이 존재하지 않음을 증명해 판정을 마친다.

# 직관

Morley 위수(Morley rank)가 $3$ 인 연결 단순 유한 Morley 위수 군 $G$ 를 [대수군](algebraic-groups.md)으로 알아보려 한다. 대수적으로 닫힌 체 $K$ 에 대해 $\mathrm{SL}\_2(K)$ 를 중심 $\lbrace\pm 1\rbrace$ 로 나눈 군을 $\mathrm{PSL}\_2(K)$(projective special linear group)라 한다. 위수 $3$ 의 단순 대수군은 이 $\mathrm{PSL}\_2(K)$ 이고, 그 안에는 위수 $2$ 의 연결 부분군인 상삼각행렬의 상이 있다.

그래서 $G$ 안에서 위수 $2$ 의 정의 가능한(definable) 연결(connected) 부분군을 찾지만 찾을 수단이 없다. 하강 사슬 조건(descending chain condition)으로는 정의 가능한 연결 부분군의 사슬이 멈춘다는 것만 나오고, 위수 $2$ 의 부분군이 있다는 것은 나오지 않는다. 위수 $1$ 의 부분군은 중심화군(centralizer)에서 얻지만 그것을 키워 위수 $2$ 로 만드는 절차가 없다.

그래서 위수 $2$ 의 부분군이 없는 경우를 따로 보면, 정의 가능한 연결 진부분군의 위수는 $0$ 이나 $1$ 뿐이다. 위수 $0$ 이면 유한하고 연결이므로 자명군이고, 위수 $1$ 이면 [강최소 군](strongly-minimal-groups.md)이라 Reineke 정리(Reineke's theorem)로 아벨군이다. 두 경우 모두 멱영(nilpotent)이다.

이 경우는 위수 $3$ 분류에서 대수군도 [가해군](solvable-groups.md)(solvable group)도 아닌 세 번째 항목으로 남는다. 정의 가능한 연결 진부분군이 모두 멱영인 비가해 군을 나쁜 군이라 부른 것이 Cherlin 의 원래 뜻이다.

# 정의

## 나쁜 군

$G$ 가 **나쁜 군(bad group)** 이라 함은 $G$ 가 연결 비가해 유한 Morley 위수 군이고, $G$ 의 모든 정의 가능한 연결 가해 부분군이 멱영이라는 것이다[^6]. 문헌마다 정의가 조금씩 다르다. Cherlin 의 원래 정의는 위수 $3$ 에 한정해 위수 $2$ 의 정의 가능 부분군이 없는 비가해 군을 가리켰다[^1][^7]. 다른 판은 정의 가능한 진 가해 부분군이 모두 유한 지표의 멱영 부분군을 갖는 비가해 군을 쓴다[^8].

$\mathrm{PSL}\_2(K)$ 는 나쁜 군이 아니다. 상삼각행렬의 상 $B$ 는 정의 가능한 연결 진부분군이다. 대각선이 $1$ 인 상삼각행렬의 상을 $U$ 라 하면 $U$ 는 $K$ 의 덧셈군과 같아 아벨군이고, 두 원소 $x,y$ 의 교환자(commutator)를 $\lbrack x,y\rbrack=x^{-1}y^{-1}xy$, 부분군 $X,Y$ 의 교환자군 $\lbrack X,Y\rbrack$ 를 그런 교환자들이 생성하는 부분군이라 하면 $\lbrack B,B\rbrack=U$ 다. $U$ 가 아벨군이므로 $B$ 는 가해다. 대각행렬 $\mathrm{diag}(t,t^{-1})$ 로 $U$ 의 원소, 곧 오른쪽 위 성분이 $x$ 인 상삼각행렬을 켤레하면 그 성분이 $t^2x$ 로 바뀐다. 그래서 $\lbrack B,U\rbrack$ 에 $(t^2-1)x$ 꼴의 원소가 모두 들어 $\lbrack B,U\rbrack=U$ 이고, 하강 중심열(lower central series)이 $U$ 에서 멈추고 자명군에 닿지 않는다. 그래서 $B$ 는 멱영이 아니다.

## Borel 부분군

$G$ 의 극대 정의 가능 연결 가해 부분군을 **Borel 부분군(Borel subgroup)** 이라 한다. $\mathrm{PSL}\_2(K)$ 에서는 앞의 $B$ 가 Borel 부분군이다. 나쁜 군에서는 정의에 따라 Borel 부분군이 멱영이다.

# 성질

## 대수군이 아님

단순 대수군의 Borel 부분군은 멱영이 아니다. 나쁜 군의 Borel 부분군은 멱영이므로 나쁜 군은 대수군이 아니다. [Cherlin–Zilber 추측](cherlin-zilber-conjecture.md)은 무한 단순 유한 Morley 위수 군이 대수군이라고 하므로, 무한 단순 나쁜 군이 있으면 그 추측의 반례다.

## Borel 부분군의 배치

극소 나쁜 군(minimal bad group)에서 극대 멱영 연결 부분군, 곧 Borel 부분군은 정의 가능하고, 자기정규화(self-normalizing)하며, 서로 켤레이고, 그 켤레들이 군 전체를 덮는다[^6]. 같은 군에는 대합(involution), 곧 위수가 $2$ 인 원소가 없다[^6].

## 대합

나쁜 군은 퇴화형(degenerate type)이다. 곧 대합이 없다. 이것은 Borovik, Corredor, Nesin, Poizat 의 생각이 함께 들어간 정리다[^8]. 여기서 대합의 "위수 $2$" 는 원소의 위수(order)이고 Morley 위수가 아니다.

유한 Morley 위수 군의 분류 계획은 [Sylow 정리](sylow-theorems.md)의 Sylow $2$ 부분군의 모양으로 경우를 나눈다. Sylow $2$ 부분군의 연결 성분이 자명한 경우가 퇴화형이고, 그 밖에 짝수형(even type), 혼합형(mixed type), 홀수형(odd type)이 있다. 나쁜 군은 대합이 없으므로 퇴화형에 들어가고, 짝수형과 혼합형을 다루는 정리들이 닿지 않는다.

## 위수 3 의 배제

Frécon 은 위수 $3$ 의 나쁜 군이 없음을 보였다[^3][^7]. Wagner 는 이것을 넓혀, Borel 부분군이 위수 $n$ 의 아벨군인 위수 $2n+1$ 의 나쁜 군이 없음을 보였다[^6].

Frécon 의 증명은 Borel 부분군의 잉여류를 선(line)으로 삼는 기하를 쓴다[^7]. 서로 다른 두 원소를 지나는 선이 꼭 하나 있음을 보조정리로 보이고, $G$ 안에 위수 $2$ 의 평면이 있음을 보인다. 그 평면에서 대합인 자기동형이 생기는데, Delahan–Nesin 의 결과로 단순 나쁜 군에는 그런 자기동형이 없으므로 모순이다[^7].

따름정리로 Cherlin 의 위수 $3$ 분류에서 세 번째 경우가 사라진다. 위수 $3$ 의 단순 유한 Morley 위수 군은 $\mathrm{PSL}\_2(K)$ 다[^3].

## 알려진 열린 문제

나쁜 군이 있는지는 알려져 있지 않다[^4]. 위수 $3$ 은 Frécon 이 배제했고, 그보다 높은 위수에서는 Borel 부분군이 아벨군이고 위수가 맞는 경우만 배제되었다[^6].

# 활용

## Cherlin–Zilber 추측

Cherlin–Zilber 추측(algebraicity conjecture, 대수성 추측)은 무한 단순 유한 Morley 위수 군이 대수적으로 닫힌 체 위의 단순 대수군이라고 한다. 무한 단순 나쁜 군은 이 추측의 반례이므로, 추측을 위수별로 확인하는 작업은 그 위수의 나쁜 군을 배제하는 단계를 거친다.

## 위수 4 와 5

Wiscons 는 위수 $4$ 의 단순군이, 정의 가능한 진부분군의 위수가 모두 $1$ 이하인 나쁜 군임을 보였다[^8]. Deloro–Wiscons 는 위수 $5$ 의 단순 유한 Morley 위수 군이 나쁜 군임을 증명했다[^5]. 위수 $4$ 와 $5$ 의 단순 대수군이 없으므로 이 결과들은 추측을 그 위수에서 확인하는 것과 나쁜 군의 배제를 같은 문제로 만든다.

## 퇴화형 군

나쁜 군에는 대합이 없으므로, 나쁜 군은 퇴화형 군 연구의 기본 사례다. 퇴화형에서는 Sylow $2$ 부분군을 쓰는 논법을 쓸 수 없으므로 [Zilber 불가분성 정리](zilber-indecomposability.md)처럼 위수와 연결성만 쓰는 도구에 의존한다.

[^1]: G. Cherlin, *Groups of small Morley rank*, Ann. Math. Logic **17** (1979), 1–28.
[^3]: O. Frécon, *Simple groups of Morley rank 3 are algebraic*, J. Amer. Math. Soc. **31** (2018), 643–659, DOI 10.1090/jams/892.
[^4]: T. Altınel, A. Borovik, G. Cherlin, *Simple Groups of Finite Morley Rank*, Math. Surveys Monogr. **145**, AMS(American Mathematical Society) (2008), ISBN 978-0-8218-4305-5.
[^5]: A. Deloro, J. Wiscons, *Simple groups of Morley rank 5 are bad*, J. Symbolic Logic (2018), arXiv:1707.02057.
[^6]: F. O. Wagner, arXiv:1703.01764, 초록과 서론.
[^7]: O. Frécon, "Bad groups in the sense of Cherlin", arXiv:1607.02994, 보조정리 3.3, 정리 4.14.
[^8]: A. Deloro, J. Wiscons, arXiv:1707.02057, 서론.

# 연관 문서

## 선수지식

- [유한 Morley 위수 군](groups-of-finite-morley-rank.md)

## 더 알아보기

- [Cherlin–Zilber 추측](cherlin-zilber-conjecture.md)

#logic #foundations #algebra #group_theory
