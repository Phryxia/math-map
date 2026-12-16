# Riesz–Markov–Kakutani 표현 정리

# 개요

**Riesz–Markov–Kakutani 표현 정리(Riesz–Markov–Kakutani representation theorem)** 는 연속함수에 수를 주는 규칙이 더하기와 상수배를 지키고 양의 함수에 양수를 주면, 그 규칙이 어떤 [측도](measure.md)로 적분한 값이라는 정리다. $\lbrack 0,1\rbrack$ 위의 연속함수 $f$ 에 $f(1/2)$ 를 주는 규칙은 이 조건을 만족하는데, 이것이 적분이라면 어느 집합에 얼마의 크기를 주는 측도로 적분한 것인지가 문제다. 이 정리는 열린 집합의 측도를 그 집합 밖에서 $0$ 이고 값이 $1$ 이하인 연속함수들에 규칙이 주는 값의 상한으로 정해 측도를 만들고, 그 측도로 적분한 값이 규칙의 값과 같음을 보인다.

# 직관

$\lbrack 0,1\rbrack$ 위의 연속함수 $f$ 에 $\Lambda f=f(1/2)$ 를 주는 규칙이 있다. $\Lambda$ 는 더하기와 상수배를 보존하고, $f\ge 0$ 이면 $\Lambda f\ge 0$ 이다. 이 규칙이 어떤 측도로 적분한 값인지 알려면 집합 $E$ 의 측도를 $\Lambda$ 에서 읽어 내야 한다. $E$ 에서 $1$, 밖에서 $0$ 인 함수 $\mathbf 1_E$ 를 넣으면 되겠지만 이 함수는 연속이 아니어서 $\Lambda$ 에 넣을 수 없다.

그래서 $\mathbf 1_E$ 에 가까운 연속함수를 넣는다. $E=\lbrack 0,1/2\rbrack$ 이면 $\lbrack 0,1/2\rbrack$ 에서 $1$ 이고 $1/2+1/n$ 이후로 $0$ 이며 그 사이에서 직선으로 내려가는 함수 $g_n$ 을 잡는다. $g_n$ 은 $n$ 이 커질수록 작아지고, $\Lambda$ 가 양수를 양수로 보내므로 $\Lambda g_n$ 도 작아진다.

그 극한을 $\lbrack 0,1/2\rbrack$ 의 측도로 둔다. 이 예에서는 모든 $n$ 에서 $g_n(1/2)=1$ 이므로 측도가 $1$ 이다.

$E=\lbrack 0,1/3\rbrack$ 으로 같은 일을 하면 $n$ 이 충분히 클 때 $g_n(1/2)=0$ 이므로 측도가 $0$ 이다. 결과는 $1/2$ 를 포함하는 집합에 $1$ 을, 포함하지 않는 집합에 $0$ 을 주는 측도이고, 이 측도로 $f$ 를 적분하면 $f(1/2)$ 가 나온다.

일반적인 $\Lambda$ 에서도 열린집합은 그 안에 받침이 있는 연속함수로 아래에서, 닫힌집합은 그 집합에서 $1$ 인 연속함수로 위에서 다가간다. $K$ 가 콤팩트 Hausdorff 이면 이런 함수가 충분히 많고, 증명은 대부분 이 극한들이 가산 가법성을 만족함을 보이는 일이다.

# 정의

## 양의 선형범함수

$C(K)$ 는 콤팩트 Hausdorff 공간(compact Hausdorff space) $K$ 위의 실숫값 [연속함수](continuity.md) 전체이고 노름은 $\Vert f\Vert_\infty=\sup_K\lvert f\rvert$ 다. 선형범함수 $\Lambda:C(K)\to\mathbb R$ 가 $f\ge 0$ 일 때마다 $\Lambda f\ge 0$ 을 만족하면 **양의 선형범함수(positive linear functional)** 라 한다.

직관 절의 $\Lambda f=f(1/2)$ 는 $f\ge 0$ 이면 $f(1/2)\ge 0$ 이므로 $C(\lbrack 0,1\rbrack)$ 위의 양의 선형범함수다. $\Lambda f=\int_0^1 f(x)\thinspace dx$ 도 양의 선형범함수이고, $\Lambda f=f(0)-f(1)$ 은 $f(x)=1-x$ 에서 $1$ 이지만 $f(x)=x$ 에서 $-1$ 이므로 양이 아니다.

양의 선형범함수는 자동으로 유계다. $-\Vert f\Vert_\infty\le f\le\Vert f\Vert_\infty$ 에 $\Lambda$ 를 적용하면 $\lvert\Lambda f\rvert\le\Lambda(1)\Vert f\Vert_\infty$ 가 나온다.

## 정칙 측도

$K$ 의 Borel 집합 위의 유한 측도 $\mu$ 가 모든 Borel 집합 $E$ 에서 다음 등식을 만족하면 **정칙(regular)** 이라 한다.

$$
\mu(E)=\inf_{U\supseteq E}\mu(U)=\sup_{C\subseteq E}\mu(C)
$$

하한은 $E$ 를 포함하는 열린집합 $U$ 에, 상한은 $E$ 에 포함되는 콤팩트 집합 $C$ 에 걸친다. 직관 절의 측도, 곧 $1/2$ 를 포함하는 집합에 $1$ 을 주는 Dirac 측도 $\delta_{1/2}$ 는 정칙이다. $1/2\in E$ 이면 콤팩트 집합 $\lbrace 1/2\rbrace\subseteq E$ 가 값 $1$ 을 갖고, $1/2\notin E$ 이면 열린집합 $\lbrack 0,1\rbrack\setminus\lbrace 1/2\rbrace\supseteq E$ 가 값 $0$ 을 갖는다.

유한 [부호 측도](signed-measures.md) $\nu$ 는 전변동(total variation) $\lvert\nu\rvert$ 가 정칙일 때 정칙이라 한다. $K$ 위의 유한 부호 정칙 Borel 측도 전체를 $M(K)$ 로 쓰고 전변동 노름 $\Vert\nu\Vert=\lvert\nu\rvert(K)$ 를 준다.

$K$ 가 콤팩트 거리공간이면 모든 유한 Borel 측도가 정칙이다. 정칙성은 거리화할 수 없는 $K$ 에서 측도의 유일성을 지키는 조건이다.

# 성질

## 양의 범함수의 표현

$K$ 가 콤팩트 Hausdorff 공간이고 $\Lambda$ 가 $C(K)$ 위의 양의 선형범함수이면, 모든 $f\in C(K)$ 에서 다음 등식을 만족하는 정칙 Borel 측도 $\mu$ 가 유일하게 존재한다.

$$
\Lambda f=\int_K f\thinspace d\mu
$$

이 측도는 $\mu(K)=\Lambda(1)$ 을 만족한다.

증명은 열린집합 $U$ 에 다음 값을 주는 데서 시작한다.

$$
\mu(U)=\sup\lbrace\Lambda f:0\le f\le 1,\thickspace\mathrm{supp}\thinspace f\subseteq U\rbrace
$$

임의의 집합에는 그것을 포함하는 열린집합의 값의 하한을 준다. 이 집합함수가 외측도이고 Borel 집합이 가측임을 보이면 [Carathéodory 확장정리](caratheodory-extension.md)로 측도가 나온다. 콤팩트 집합 $C$ 와 그것을 포함하는 열린집합 $U$ 사이에 $C$ 에서 $1$ 이고 받침이 $U$ 안에 있는 연속함수가 있다는 Urysohn 보조정리(Urysohn's lemma)([분리공리](separation-axioms.md))가 모든 단계에서 쓰인다. 마지막으로 $f$ 의 값의 범위를 잘게 나누어 $\Lambda f$ 와 $\int f\thinspace d\mu$ 가 오차 안에서 같음을 보인다.

## 쌍대 공간의 표현

$C(K)$ 의 [쌍대 공간](dual-space.md)에 속하는 유계 선형범함수 $\Lambda$ 마다 $\Lambda f=\int_K f\thinspace d\nu$ 인 $\nu\in M(K)$ 가 유일하게 존재하고 $\Vert\Lambda\Vert=\lvert\nu\rvert(K)$ 다. 곧 사상 $\nu\mapsto(f\mapsto\int f\thinspace d\nu)$ 는 $M(K)$ 에서 $C(K)^\ast$ 로 가는 등거리 동형사상(isometric isomorphism)이다.

증명은 $f\ge 0$ 에서 $\Lambda^+f=\sup\lbrace\Lambda g:0\le g\le f\rbrace$ 로 두고 선형으로 넓히는 데서 시작한다. 그러면 $\Lambda^+$ 와 $\Lambda^-=\Lambda^+-\Lambda$ 가 둘 다 양의 선형범함수다. 각각에 앞 절의 정리를 적용해 얻은 두 측도의 차가 $\nu$ 다. $\Vert\Lambda\Vert\le\lvert\nu\rvert(K)$ 는 $\lvert\int f\thinspace d\nu\rvert\le\Vert f\Vert_\infty\lvert\nu\rvert(K)$ 에서 나온다. 반대 부등식은 $\nu$ 의 Hahn 분해(Hahn decomposition)의 양집합과 음집합을 콤팩트 집합으로 안에서 근사하고, Urysohn 보조정리로 양집합 쪽에서 $1$, 음집합 쪽에서 $-1$ 에 가까운 연속함수를 만들어 얻는다.

## 국소 콤팩트 공간

$X$ 가 국소 콤팩트 Hausdorff 공간이면 콤팩트 받침을 갖는 연속함수 공간 $C_c(X)$ 위의 양의 선형범함수가 같은 방식으로 Radon 측도(Radon measure)에 대한 적분이다. Radon 측도는 콤팩트 집합에서 유한하고, 모든 Borel 집합에서 바깥 정칙(outer regular)이며 열린집합에서 안쪽 정칙(inner regular)인 Borel 측도다. 무한대에서 $0$ 으로 가는 연속함수 공간 $C_0(X)$ 의 쌍대 공간은 $X$ 위의 유한 부호 정칙 Borel 측도의 공간이다.

## 구간의 경우

$K=\lbrack 0,1\rbrack$ 이면 유한 부호 정칙 Borel 측도 $\nu$ 와 $g(x)=\nu(\lbrack 0,x\rbrack)$ 로 정한 오른쪽 연속인 [유계변동 함수](bounded-variation.md) $g$ 가 대응한다. 그래서 $C\lbrack 0,1\rbrack$ 위의 유계 선형범함수는 모두 다음 꼴의 [Riemann–Stieltjes 적분](riemann-stieltjes-integral.md)이다.

$$
\Lambda f=\int_0^1 f\thinspace dg
$$

이때 $\Vert\Lambda\Vert$ 는 $g$ 의 전변동이다. 직관 절의 $\Lambda f=f(1/2)$ 에서는 $g=\mathbf 1_{\lbrack 1/2,1\rbrack}$ 이다. Riesz 가 1909 년에 처음 증명한 것이 이 꼴이다[^1].

# 활용

- [Banach–Alaoglu 정리](banach-alaoglu.md)와 함께 쓰면 콤팩트 공간 $K$ 위의 확률측도 전체가 약 $\ast$ 위상(weak-∗ topology)에서 콤팩트하다. 연속사상 $T:K\to K$ 에 대해 $k=0,\dots,n-1$ 에 걸친 $\delta_{T^kx}$ 의 평균을 만들고 그 극한점을 잡아 불변 확률측도의 존재를 증명하는 Krylov–Bogolyubov 정리(Krylov–Bogolyubov theorem)가 이 [콤팩트성](compactness.md)을 쓴다.
- [Haar 측도](haar-measure.md)는 $C_c(G)$ 위의 평행이동 불변인 양의 선형범함수로 먼저 세우고 이 정리로 측도로 바꾸어 구성할 수 있다.
- [약수렴](weak-convergence.md)은 콤팩트 거리공간 위에서 확률측도를 $C(K)^\ast$ 의 원소로 본 약 $\ast$ 수렴과 같다.
- [스펙트럼 정리](spectral-theorem.md)의 연속 함수해석(continuous functional calculus)은 자기수반 작용소 $A$ 와 벡터 $x$ 에 대해 $f\mapsto\langle f(A)x,x\rangle$ 이 스펙트럼 위 연속함수의 양의 선형범함수이므로, 이 정리로 스펙트럼 측도를 얻는다.

[^1]: F. Riesz, "Sur les opérations fonctionnelles linéaires", *Comptes Rendus de l'Académie des Sciences* **149** (1909), 974–977. 일반 콤팩트 Hausdorff 공간으로 넓힌 결과는 S. Kakutani, "Concrete representation of abstract (M)-spaces", *Annals of Mathematics* **42** (1941), 994–1024.

# 연관 문서

## 선수지식

- [부호 측도](signed-measures.md)
- [쌍대 공간](dual-space.md)
- [분리공리](separation-axioms.md)

## 더 알아보기

- [Hausdorff 적률 문제](hausdorff-moment-problem.md)
- [Choquet 정리](choquet-theorem.md)

#measure_theory #functional_analysis #topology #theorem
