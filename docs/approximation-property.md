# 근사 성질

# 개요

**근사 성질(approximation property)** 은 [Banach 공간](banach-spaces.md)의 항등사상을, 콤팩트 집합 위에서는 상이 유한차원인 작용소로 얼마든지 가깝게 바꿀 수 있다는 성질이다. 연속함수 하나를 꼭짓점 $n+1$ 개의 꺾은선으로 바꾸면 그 오차는 $n$ 이 커질수록 줄고, 꺾은선들은 차원이 $n+1$ 인 공간에 들어 있다. 이런 근사가 공간 전체에서 가능하면 [콤팩트 작용소](compact-operators.md)를 행렬처럼 유한한 계산으로 다룰 수 있고, 근사 성질은 그것이 가능한 공간을 가른다.

# 직관

$C\lbrack 0,1\rbrack$ 의 함수 $f$ 에 대해 $L_nf$ 를 점 $0,1/n,2/n,\dots,1$ 에서 $f$ 와 값이 같고 그 사이에서 일차인 꺾은선이라 하자. $L_nf$ 는 꼭짓점 값 $n+1$ 개로 정해지므로 $L_n$ 의 상은 $n+1$ 차원이다. $x$ 가 $\lbrack k/n,(k+1)/n\rbrack$ 에 있으면 $L_nf(x)$ 는 $f(k/n)$ 과 $f((k+1)/n)$ 의 가중평균이다.

$\vert f(x)-f(y)\vert\le\vert x-y\vert$ 와 $\vert f\vert\le 1$ 을 만족하는 함수 전체를 $K$ 라 하면, $K$ 의 모든 $f$ 에서 $\vert L_nf(x)-f(x)\vert\le 1/n$ 이다. 가중평균의 두 값이 모두 $f(x)$ 와 $1/n$ 이하로 다르기 때문이다. 그래서 $K$ 위에서 $L_n$ 은 항등사상과 고르게 $1/n$ 이하로 다르다.

$K$ 는 [Arzelà–Ascoli 정리](arzela-ascoli.md)로 콤팩트이고, 콤팩트 작용소 $T$ 가 단위구를 보내는 집합도 콤팩트다. $T(B)$ 위에서 $L_n$ 이 항등사상과 $\varepsilon$ 이하로 다르면 $\Vert L_nT-T\Vert\le\varepsilon$ 이고, $L_nT$ 는 상이 유한차원이다. 콤팩트 집합 위에서 항등사상을 이렇게 근사하는 성질이 근사 성질이다.

# 정의

## 근사 성질

Banach 공간 $X$ 의 모든 콤팩트 집합 $K\subseteq X$ 와 $\varepsilon\gt 0$ 에 대해, 상이 유한차원인 유계 작용소 $S:X\to X$ 가 있어 다음 부등식이 성립한다고 하자.

$$
\sup_{x\in K}\Vert Sx-x\Vert\le\varepsilon
$$

그러면 $X$ 가 **근사 성질** 을 갖는다고 한다. 상이 유한차원인 유계 작용소를 유한 계수 작용소(finite-rank operator)라 한다. 직관 절의 $C\lbrack 0,1\rbrack$ 에서는 $S=L_n$ 이 그런 작용소다. 일반적인 콤팩트 집합에서도 공통의 연속도가 있으므로 같은 논법이 성립한다.

## 유계 근사 성질

위의 $S$ 를 언제나 $\Vert S\Vert\le\lambda$ 로 고를 수 있으면 $X$ 가 **$\lambda$ 유계 근사 성질(bounded approximation property)** 을 갖는다고 한다. $C\lbrack 0,1\rbrack$ 의 $L_n$ 은 $\Vert L_nf\Vert\le\Vert f\Vert$ 이므로 $C\lbrack 0,1\rbrack$ 은 $1$ 유계 근사 성질을 갖는다.

# 성질

## 콤팩트 작용소의 근사

$X$ 가 근사 성질을 가질 필요충분조건은, 모든 Banach 공간 $Y$ 에서 $X$ 로 가는 모든 콤팩트 작용소가 유한 계수 작용소들의 노름 극한인 것이다. Grothendieck 가 증명했다[^1].

한쪽 방향은 직관 절의 계산이다. $T:Y\to X$ 가 콤팩트이면 $K=\overline{T(B_Y)}$ 가 콤팩트이므로, $K$ 위에서 $\varepsilon$ 이하로 다른 유한 계수 작용소 $S$ 로 $\Vert ST-T\Vert\le\varepsilon$ 이다. 반대 방향은 콤팩트 집합을 콤팩트 작용소의 상으로 실현하고 쌍대성을 써서 증명한다.

## Schauder 기저와 비교

[Schauder 기저](schauder-bases.md)가 있는 공간은 기저 상수 $C$ 에 대해 $C$ 유계 근사 성질을 갖는다. 부분합 사영 $P_N$ 은 유한 계수이고 $\Vert P_N\Vert\le C$ 이며 각 점에서 항등사상으로 수렴한다. 콤팩트 집합 $K$ 를 유한 개의 $\varepsilon$ 공으로 덮고 그 중심에서 수렴을 쓰면, $\Vert P_Nx-x\Vert\le(C+2)\varepsilon$ 이 $K$ 전체에서 성립한다.

그래서 근사 성질이 없는 공간은 Schauder 기저를 갖지 않는다. 역은 성립하지 않는다. Szarek 은 유계 근사 성질을 갖지만 Schauder 기저가 없는 분리 가능한 공간을 만들었다[^4].

## 근사 성질이 없는 공간

Enflo 는 근사 성질이 없는 분리 가능한 Banach 공간을 만들었다[^2]. Davie 와 Szankowski 는 $p\ne 2$ 인 $\ell^p$ 의 닫힌 부분공간 가운데 근사 성질이 없는 것이 있음을 보였다. Szankowski 는 [Hilbert 공간](hilbert-spaces.md) 위의 유계 작용소 전체가 작용소 노름으로 이루는 공간도 근사 성질이 없음을 보였다[^3].

Hilbert 공간, $1\le p\lt\infty$ 인 $L^p$ 공간, 콤팩트 Hausdorff 공간 위의 연속함수 공간은 모두 $1$ 유계 근사 성질을 갖는다. Hilbert 공간에서는 유한차원 부분공간 위로 내리는 직교사영이 그 작용소다.

## 쌍대 공간

쌍대 공간 $X^\ast$ 가 근사 성질을 가지면 $X$ 도 근사 성질을 갖는다. 역은 성립하지 않는다. $X$ 는 근사 성질을 갖고 $X^\ast$ 는 갖지 않는 분리 가능한 공간이 있다[^5].

# 활용

대각합의 정의에 쓰인다. $x_n^\ast\in X^\ast$, $x_n\in X$ 가 $\Vert x_n^\ast\Vert\Vert x_n\Vert$ 의 합이 유한하도록 주어졌다고 하자. 그러면 다음 작용소 $T$ 는 유계이고, 그 대각합 후보는 다음 값이다.

$$
\begin{gathered}
Tx=\sum x_n^\ast(x)x_n\cr
\mathrm{tr}\thinspace T=\sum x_n^\ast(x_n)
\end{gathered}
$$

두 합은 모든 $n$ 에 걸친다. 대각합을 이렇게 정하려면 이 값이 $T$ 의 표현에 의존하지 않아야 한다. Grothendieck 는 이것이 모든 표현에서 성립할 필요충분조건이 $X$ 의 근사 성질임을 보였다[^1]. 이 대응은 [텐서곱](tensor-products.md) $X^\ast\otimes X$ 의 완비화에서 작용소 공간으로 가는 사상이 단사인지의 문제다.

적분방정식의 수치해법에도 쓰인다. Galerkin 법(Galerkin method)은 콤팩트 적분작용소 $T$ 를, 유한차원 부분공간 위로 내리는 사영 $P_n$ 과 합성한 $P_nT$ 로 바꾸어 푼다. $P_n$ 이 고르게 유계이고 각 점에서 항등사상으로 수렴하면 $\Vert P_nT-T\Vert\to 0$ 이고, 증명은 직관 절의 계산과 같다.

기저 문제도 이것으로 풀렸다. 근사 성질이 없는 공간은 Schauder 기저가 없으므로, Enflo 의 구성으로 Banach 의 기저 문제가 부정적으로 풀렸다.

[^1]: A. Grothendieck, "Produits tensoriels topologiques et espaces nucléaires", Memoirs of the American Mathematical Society 16 (1955).

[^2]: P. Enflo, "A counterexample to the approximation problem in Banach spaces", Acta Mathematica 130 (1973), 309–317.

[^3]: A. Szankowski, "B(H) does not have the approximation property", Acta Mathematica 147 (1981), 89–108.

[^4]: S. J. Szarek, "A Banach space without a basis which has the bounded approximation property", Acta Mathematica 159 (1987), 81–98.

[^5]: J. Lindenstrauss, L. Tzafriri, *Classical Banach Spaces I*, Springer (1977), 1.e 절.

# 연관 문서

## 선수지식

- [Schauder 기저](schauder-bases.md)
- [콤팩트 작용소](compact-operators.md)

## 더 알아보기

- [핵 작용소](nuclear-operators.md)

#functional_analysis #analysis
