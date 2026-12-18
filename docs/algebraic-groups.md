# 대수군

# 개요

**대수군(algebraic group)** 은 원소가 다항식 방정식의 해로 주어지고 곱과 역원도 다항식으로 계산되는 [군](groups.md)이다. [행렬식](determinants.md)이 $1$ 인 $2\times2$ [행렬](matrices.md) 전체는 방정식 $ad-bc=1$ 의 해이고, 두 행렬의 곱과 역행렬의 성분은 원래 성분의 다항식이다. 대수군은 군의 구조를 다항식 방정식의 기하로 조사해, 부분군의 모양과 단순군의 분류를 다양체의 차원과 [근계](root-systems.md)로 계산한다.

# 직관

$\mathrm{SL}(2,\mathbb C)$ 의 부분군을 유한군처럼 분류하려 한다. 유한군에서는 Lagrange 정리가 부분군의 위수를 전체 위수의 약수로 묶어 후보를 유한하게 만든다. $\mathrm{SL}(2,\mathbb C)$ 의 원소는 무한히 많으므로 셀 것이 없고, 이 방법으로는 후보가 줄지 않는다.

$\mathrm{SL}(2,\mathbb C)$ 는 방정식 $ad-bc=1$ 의 해집합이므로 [대수다양체](algebraic-varieties.md)이고 차원이 $3$ 이다. 다항식 조건으로 정의되는 부분군만 보면 그 부분군에도 차원이 있다. 대각행렬 전체는 $a d=1$ 과 $b=c=0$ 으로 정해지니 차원이 $1$ 이고, 상삼각행렬 전체는 $c=0$ 으로 정해지니 차원이 $2$ 다. 위수 대신 $0$ 과 $3$ 사이의 정수가 나온다.

이 차원으로 가해 부분군을 묶는다. 상삼각행렬의 군 $B$ 는 가해이고 차원이 $2$ 다. $B$ 를 포함하는 더 큰 연결 가해 부분군은 $\mathrm{SL}(2,\mathbb C)$ 자신뿐이고 그것은 가해가 아니므로, $B$ 는 극대다.

기저를 바꾸면 다른 극대 연결 가해 부분군이 나오지만 모두 $B$ 와 공역이다. 몫 $\mathrm{SL}(2,\mathbb C)/B$ 는 $\mathbb C^2$ 의 직선 전체, 곧 $\mathbb P^1$ 이다.

$B$ 안에서 두 종류의 원소가 갈린다. 대각행렬은 대각화되어 있고, 대각이 모두 $1$ 인 상삼각행렬 $g$ 는 $(g-1)^2=0$ 을 만족한다. 두 종류가 각각 차원 $1$ 의 부분군 $T$ 와 $U$ 를 이루고 $B=TU$ 이며 $T\cap U=1$ 이다. 일반 대수군에서 $T$ 에 해당하는 것이 원환면이고 $U$ 에 해당하는 것이 멱단 부분군이다.

# 정의

## 아핀 대수군

체 $k$ 위의 **아핀 대수군(affine algebraic group)** 은 아핀 대수다양체 $G$ 와 점 $e\in G$, 그리고 다음 두 다항식 사상으로 이루어진 $(G,m,i,e)$ 가 군이 되는 것이다.

$$
\begin{gathered}
m:G\times G\to G\cr
i:G\to G
\end{gathered}
$$

$\mathrm{SL}(2)$ 는 방정식 $ad-bc=1$ 의 해집합이고, 곱의 성분은 성분의 이차식, 역원은 $(a,b,c,d)\mapsto(d,-b,-c,a)$ 이므로 아핀 대수군이다. $\mathrm{GL}(n)$ 은 $n^2+1$ 개 변수 $(a_{jl},t)$ 의 방정식 $t\det(a_{jl})=1$ 로 아핀 다양체가 된다. $\mathrm{SL}(n)$ 은 $\det=1$, 직교군은 $g^{\mathsf T}g=1$ 로 정해진다.

## 연결 성분

Zariski 위상에서 $e$ 가 속한 연결 성분을 $G^\circ$ 라 한다. $G=G^\circ$ 인 대수군을 **연결(connected)** 대수군이라 한다.

직교군 $\mathrm{O}(2)$ 는 $\det g=1$ 인 회전과 $\det g=-1$ 인 반사의 두 조각으로 갈리므로 연결이 아니고, $\mathrm{O}(2)^\circ=\mathrm{SO}(2)$ 다. $\mathrm{SL}(2)$ 는 연결이다.

## 원환면과 멱단 부분군

$\mathbb G_m=\mathrm{GL}(1)$ 을 **곱셈군(multiplicative group)** 이라 한다. $\mathbb G_m^r$ 과 동형인 닫힌 부분군을 **원환면(torus)** 이라 하고 $r$ 을 그 **계수(rank)** 라 한다.

$g\in\mathrm{GL}(n)$ 이 **멱단(unipotent)** 이라는 것은 $(g-1)^n=0$ 이라는 뜻이고, **반단순(semisimple)** 이라는 것은 대각화된다는 뜻이다. 원소가 모두 멱단인 부분군을 **멱단 부분군(unipotent subgroup)** 이라 한다.

$\mathrm{SL}(2)$ 의 대각행렬 군 $T$ 는 $a\mapsto\mathrm{diag}(a,a^{-1})$ 로 $\mathbb G_m$ 과 동형이므로 계수 $1$ 인 원환면이다. 대각이 모두 $1$ 인 상삼각행렬의 군 $U$ 는 원소마다 $(g-1)^2=0$ 이므로 멱단 부분군이다. $\mathrm{GL}(n)$ 에서는 같은 꼴의 군 $U_n$ 이 멱단 부분군이다.

## Borel 부분군

연결 대수군 $G$ 의 **Borel 부분군(Borel subgroup)** 은 극대 연결 가해 닫힌 부분군이다. 직관 절의 상삼각행렬 군 $B$ 가 $\mathrm{SL}(2)$ 의 Borel 부분군이고, $\mathrm{GL}(n)$ 에서는 상삼각행렬의 군이 Borel 부분군이다.

$G$ 의 **근기(radical)** $R(G)$ 는 극대 연결 정규 가해 부분군이고, **멱단 근기(unipotent radical)** $R_u(G)$ 는 그 가운데 멱단인 원소 전체다. $R_u(G)=1$ 인 연결군을 **환원적(reductive)**, $R(G)=1$ 인 연결군을 **반단순** 이라 한다. $\mathrm{GL}(n)$ 은 환원적이고 근기가 스칼라 행렬이므로 반단순이 아니다. $\mathrm{SL}(n)$ 은 반단순이다.

# 성질

## 선형성

아핀 대수군은 어떤 $\mathrm{GL}(n)$ 의 Zariski 닫힌 부분군과 동형이다[^1].

그래서 아핀 대수군을 선형 대수군(linear algebraic group)이라고도 한다. 증명은 $G$ 의 좌표환에 $G$ 가 평행이동으로 작용하는 것을 보고, 좌표환의 유한차원 불변 부분공간 하나를 잡아 그 위의 표현을 얻는 것이다.

## 단위 성분

$G^\circ$ 는 유한 지표의 닫힌 정규 부분군이고 $G/G^\circ$ 는 유한군이다. 그래서 대수군의 구조 문제는 대개 연결 대수군의 문제로 옮긴다.

## Jordan 분해

$G$ 가 아핀 대수군이고 $g\in G$ 이면 $g=g_sg_u$ 로 쓰는 방법이 하나뿐이다. 여기서 $g_s\in G$ 는 반단순, $g_u\in G$ 는 멱단이고 둘은 교환한다[^2].

행렬에서는 [Jordan 표준형](jordan-canonical-form.md)의 대각 부분과 나머지로 가르면 된다. 이 분해가 $G$ 안에서 일어난다는 것이 내용이고, 분해가 매장 $G\le\mathrm{GL}(n)$ 의 선택에 의존하지 않는 것도 따라온다.

## Borel 부분군의 공역성

Borel 고정점 정리에 따르면, 대수적으로 닫힌 체 위의 연결 가해 대수군이 비지 않은 사영 다양체에 작용할 때 고정점이 있다[^1].

증명은 [가해군](solvable-groups.md)의 유도열을 따라 내려가며 아벨군의 경우로 줄이고, 사영 다양체의 완비성에서 궤도의 닫힘이 다시 사영임을 쓰는 것이다.

Borel 의 정리에 따르면, 대수적으로 닫힌 체 위의 연결 대수군 $G$ 에서 Borel 부분군은 모두 공역이고, $B$ 가 Borel 부분군이면 $G/B$ 는 사영 다양체다. 극대 원환면도 모두 공역이다[^1].

공역성의 증명은 고정점 정리를 $G/B$ 위의 작용에 적용하는 것이다. 다른 Borel 부분군 $B'$ 가 $G/B$ 에서 고정하는 점을 잡으면 $B'\le gBg^{-1}$ 이 되고 극대성에서 등호가 된다.

## 근계 데이터

$G$ 를 연결 환원적군, $T\le G$ 를 극대 원환면이라 한다. 지표 격자 $X^\ast(T)=\mathrm{Hom}(T,\mathbb G_m)$ 은 $\mathbb Z^r$ 과 동형이다. $T$ 가 [Lie 대수](lie-algebras.md) $\mathfrak g$ 에 수반작용으로 작용할 때 나타나는 $0$ 이 아닌 무게를 **근**이라 하고 그 집합을 $\Phi\subseteq X^\ast(T)$ 라 한다. $\Phi$ 는 근계이고 그 [Weyl 군](weyl-groups.md)은 $W=N_G(T)/T$ 와 일치한다.

Chevalley 의 정리에 따르면, 대수적으로 닫힌 체 위의 연결 반단순군은 근계 데이터 $(X^\ast(T),\Phi,X_\ast(T),\Phi^\vee)$ 로 동형까지 결정된다. 단순 반단순군의 근계는 $A_n$, $B_n$, $C_n$, $D_n$, $E_6$, $E_7$, $E_8$, $F_4$, $G_2$ 뿐이다[^3].

분류 목록은 복소 단순 Lie 대수의 목록과 같다. 표수에 무관하게 같은 목록이 나오는 것이 대수군 쪽 분류의 내용이고, 각 근계에 대응하는 군을 $\mathbb Z$ 위에서 세울 수 있다.

## Bruhat 분해

$B$ 를 Borel 부분군, $W$ 를 Weyl 군이라 하면 $G$ 는 다음 서로소 합집합이다[^2].

$$
G=\bigsqcup BwB
$$

합집합은 $w\in W$ 에 걸친다. 겹층 $BwB$ 의 차원은 $\dim B+\ell(w)$ 이고 $\ell$ 은 [Coxeter 군](coxeter-groups.md)의 길이 함수다. $G/B$ 의 겹층 분해가 여기서 나오며 Schubert 세포가 그것이다.

## 아핀이 아닌 대수군

Chevalley 의 다른 정리에 따르면, 연결 대수군 $G$ 에는 $G/N$ 이 [아벨 다양체](abelian-varieties.md)가 되는 연결 아핀 정규 부분군 $N$ 이 하나뿐이다[^4].

그러므로 연결 대수군은 아핀인 부분과 아벨 다양체인 몫으로 갈린다. 아핀 쪽이 위 분류의 대상이고 아벨 다양체 쪽은 완비 다양체의 이론으로 간다.

# 활용

- **[Chevalley 군](chevalley-groups.md).** 각 근계에 딸린 $\mathbb Z$ 위의 군을 [유한체](finite-fields.md) $\mathbb F_q$ 에서 보면 유한군이 나온다. [유한 단순군 분류](finite-simple-groups.md)의 족 가운데 가장 큰 부분이 이 꼴이고, 뒤틀어 얻는 것까지 더하면 산재군 $26$ 개를 뺀 나머지가 된다.
- **유한 Morley 위수 군.** Zariski 차원이 하는 일을 Morley 위수가 대신한다. 대수적으로 닫힌 체 위의 대수군은 모두 [유한 Morley 위수 군](groups-of-finite-morley-rank.md)이고, 역을 묻는 것이 [Cherlin–Zilber 추측](cherlin-zilber-conjecture.md)이다.
- **미분 Galois 이론.** 선형 미분방정식의 Picard–Vessiot 확대의 자기동형군이 상수체 위의 선형 대수군이고, 그 군의 가해성이 해를 적분과 지수로 쓸 수 있는지를 판정한다. [미분 Galois 이론](differential-galois-theory.md)이 그 대응이다.
- **[깃발다양체](flag-varieties.md).** 몫 $G/B$ 는 매끄러운 사영 다양체이고 그 위의 직선다발의 코호몰로지가 $G$ 의 기약 표현을 준다. [Borel–Weil–Bott 정리](borel-weil-bott.md)가 그 계산이다.
- **표현의 완전환원성.** 표수 $0$ 에서 환원적군의 유한차원 표현은 기약 표현의 직합이다. 표수가 양이면 이것이 깨지고, 거기서 모듈러 표현론이 시작한다.

[^1]: A. Borel, *Linear Algebraic Groups*, 2nd ed., Springer GTM 126, 1991.

[^2]: J. E. Humphreys, *Linear Algebraic Groups*, Springer GTM 21, 1975.

[^3]: C. Chevalley, *Classification des groupes algébriques semi-simples*, Séminaire 1956–1958, Springer, 2005.

[^4]: C. Chevalley, *Une démonstration d'un théorème sur les groupes algébriques*, J. Math. Pures Appl. 39 (1960), 307–317.

# 연관 문서

## 선수지식

- [군](groups.md)
- [대수다양체](algebraic-varieties.md)

## 더 알아보기

- [깃발다양체](flag-varieties.md)
- [유한 Morley 위수 군](groups-of-finite-morley-rank.md)
- [Shimura 다양체](shimura-varieties.md)
- [기하 불변량 이론](geometric-invariant-theory.md)
- [대수군의 Tamagawa 수](tamagawa-numbers.md)
- [Lang–Steinberg 정리](lang-steinberg-theorem.md)
- [Tits 건물](tits-buildings.md)

#algebra #group_theory #linear_algebra
