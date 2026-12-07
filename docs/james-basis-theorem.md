# James 기저 정리

# 개요

**James 기저 정리(James' theorem on bases)** 는 [Schauder 기저](schauder-bases.md)가 있는 [Banach 공간](banach-spaces.md)이 반사적인지를 기저의 두 성질로 판정하는 정리다. 극한이 $0$ 인 수열들의 공간 $c_0$ 에서 $(1,0,0,\dots)$, $(1,1,0,\dots)$, $(1,1,1,0,\dots)$ 은 노름이 모두 $1$ 인데 수렴하지 않고, 극한이 되어야 할 $(1,1,1,\dots)$ 는 공간 밖에 있다. 정리는 이런 부분합과, 끝부분에서 작아지지 않는 범함수가 없는 것이 반사성과 동치임을 보이고, 무조건 기저가 있으면 반사성이 $c_0$ 나 $\ell^1$ 과 동형인 부분공간이 없는 것과 동치임을 보인다.

# 직관

$c_0$ 의 단위벡터 $e_n$ 으로 부분합 $S_N=e_1+\cdots+e_N$ 을 만든다. 최댓값 노름으로 $\Vert S_N\Vert=1$ 이라 부분합은 유계이지만, $\Vert S_M-S_N\Vert=1$ 이어서 수렴하지 않는다. 계수 $(1,1,1,\dots)$ 는 $c_0$ 의 원소가 아니고 $\ell^\infty$ 의 원소다. [반사 공간](reflexive-spaces.md) 문서의 표준 매장으로 보면 $\ell^\infty$ 는 $c_0$ 의 이중쌍대이므로, $c_0$ 는 이중쌍대의 원소 $(1,1,1,\dots)$ 를 놓친다.

$\ell^1$ 에서는 반대쪽이 막힌다. 모든 자리를 더하는 범함수 $f(x)=\sum_nx_n$ 은 $\ell^\infty=(\ell^1)^\ast$ 의 원소 $(1,1,1,\dots)$ 이다. $N$ 번째 뒤의 자리에만 값이 있는 $x$ 로 $f$ 를 재면 $f(e_{N+1})=1$ 이라, $f$ 의 크기는 끝부분에서 줄지 않는다. 좌표 범함수의 유한 일차결합은 끝부분에서 $0$ 이므로 $f$ 에 노름으로 가까워질 수 없고, 좌표 범함수는 $(\ell^1)^\ast$ 를 다 덮지 못한다.

$1\lt p\lt\infty$ 의 $\ell^p$ 에서는 두 막힘이 모두 없다. 부분합이 유계이면 계수가 $\ell^p$ 에 있어 급수가 수렴하고, $(\ell^p)^\ast=\ell^q$ 의 원소는 끝부분의 노름이 $0$ 으로 간다.

# 정의

Banach 공간 $X$ 의 Schauder 기저 $(e_n)$, 좌표 범함수 $(e_n^\ast)$, 부분합 사영 $P_N$ 은 Schauder 기저 문서의 것이다.

## 유계 완비 기저

스칼라열 $(a_n)$ 에서 $\sup_N\Vert\sum_{n\le N}a_ne_n\Vert\lt\infty$ 이면 언제나 $\sum_na_ne_n$ 이 수렴할 때, $(e_n)$ 을 **유계 완비 기저(boundedly complete basis)** 라 한다.

예. $\ell^1$ 의 단위벡터열은 유계 완비다. 부분합이 유계이면 $\sum_n\vert a_n\vert\lt\infty$ 이기 때문이다. $c_0$ 의 단위벡터열은 직관 절의 $a_n=1$ 때문에 유계 완비가 아니다.

## 수축 기저

모든 $f\in X^\ast$ 에서 다음이 성립하면 $(e_n)$ 을 **수축 기저(shrinking basis)** 라 한다.

$$
\lim_{N\to\infty}\Vert f\vert_{\overline{\mathrm{span}}\lbrace e_n:n\gt N\rbrace}\Vert=0
$$

$f$ 를 $N$ 번째 뒤의 기저벡터들이 생성하는 닫힌 부분공간으로 제한한 노름이 $0$ 으로 간다는 뜻이다. 이것은 $(e_n^\ast)$ 가 $X^\ast$ 의 Schauder 기저라는 것과 동치다.

예. $c_0$ 의 단위벡터열은 수축 기저다. $(c_0)^\ast=\ell^1$ 의 원소는 끝부분의 합이 $0$ 으로 간다. $\ell^1$ 의 단위벡터열은 직관 절의 $f$ 때문에 수축 기저가 아니다.

# 성질

## 반사성의 판정

정리. Schauder 기저 $(e_n)$ 이 있는 Banach 공간 $X$ 가 반사적인 것은 $(e_n)$ 이 수축 기저이면서 유계 완비 기저인 것과 동치다[^1].

증명의 요지. 수축 기저이면 $(e_n^\ast)$ 가 $X^\ast$ 의 기저이므로, $F\in X^{\ast\ast}$ 는 값 $a_n=F(e_n^\ast)$ 로 정해진다. $g\in X^\ast$ 에 대해 $g(\sum_{n\le N}a_ne_n)=F(P_N^\ast g)$ 이므로 부분합의 노름은 $K\Vert F\Vert$ 이하이고, $K$ 는 기저 상수다. 유계 완비이므로 $x=\sum_na_ne_n$ 이 수렴하고, $x$ 와 $F$ 는 $X^\ast$ 의 기저 위에서 같은 값을 가져 $F$ 는 $x$ 의 표준 매장이다.

반대 방향에서는 반사 공간의 유계열이 약수렴하는 부분열을 갖는다는 것을 쓴다. 부분합 $S_N=\sum_{n\le N}a_ne_n$ 이 유계이면 약수렴하는 부분열의 극한 $x$ 에서 $e_n^\ast(x)=a_n$ 이므로, $\sum_na_ne_n$ 은 $x$ 의 기저 전개로 수렴한다. 수축이 아니면 $f\in X^\ast$ 와 $\varepsilon\gt 0$ 이 있어 지지가 점점 뒤로 가는 노름 $1$ 의 블록 $u_k$ 에서 $f(u_k)\gt\varepsilon$ 이다. 좌표마다 $u_k$ 는 $0$ 으로 가므로 약한 극한은 $0$ 뿐이어서 모순이다.

## 쌍대 기저

$(e_n)$ 이 수축 기저이면 $(e_n^\ast)$ 는 $X^\ast$ 의 유계 완비 기저다[^1]. $c_0$ 의 단위벡터열의 좌표 범함수는 $\ell^1$ 의 단위벡터열이고, 그 열은 위의 예대로 유계 완비다.

반대로 $(e_n)$ 이 유계 완비 기저이면 $X$ 는 $(e_n^\ast)$ 가 생성하는 $X^\ast$ 의 닫힌 부분공간의 쌍대와 동형이다[^1].

## 무조건 기저

정리. Schauder 기저 문서의 무조건 기저 $(e_n)$ 에서 다음이 성립한다[^1].

- $(e_n)$ 이 유계 완비가 아니면 $X$ 는 $c_0$ 와 동형인 부분공간을 갖는다.
- $(e_n)$ 이 수축 기저가 아니면 $X$ 는 $\ell^1$ 과 동형인 부분공간을 갖는다.

따라서 무조건 기저가 있는 Banach 공간은 $c_0$ 와도 $\ell^1$ 과도 동형인 부분공간을 갖지 않을 때, 그리고 그때에만 반사적이다.

증명의 요지. 유계 완비가 아니면 부분합이 유계인데 수렴하지 않는 급수가 있고, 그 급수에서 노름이 $\varepsilon$ 이상인 블록 $u_k$ 들을 고를 수 있다. 무조건 상수로 $\Vert\sum_k\varepsilon_ku_k\Vert$ 가 부호와 상관없이 유계이므로 $\Vert\sum_kc_ku_k\Vert$ 는 $\max_k\vert c_k\vert$ 와 동치인 노름이 되고, $(u_k)$ 가 생성하는 공간이 $c_0$ 와 동형이다. 수축이 아닌 경우는 쌍대 쪽에서 같은 논법으로 $\ell^1$ 을 얻는다.

## James 공간

$c_0$ 도 $\ell^1$ 도 부분공간으로 갖지 않는데 반사적이 아닌 공간이 있다. James 공간(James space) $J$ 는 반사 공간 문서의 정의 절이 든, 이중쌍대와 등거리 동형이면서 반사적이 아닌 공간이다. $J$ 의 단위벡터열은 수축 기저이지만 유계 완비가 아니다[^2]. 그러므로 $J$ 에는 무조건 기저가 없다.

# 활용

- 반사성의 확인. 함수 공간에 무조건 기저가 있으면 $c_0$ 와 $\ell^1$ 이 들어 있는지만 보면 된다. $1\lt p\lt\infty$ 의 $L^p$ 는 Haar 계가 무조건 기저이고 $c_0$ 와 $\ell^1$ 을 부분공간으로 갖지 않으므로 반사적이다.
- 쌍대 공간의 기저. 수축 기저가 있는 공간의 쌍대는 기저가 있고 분리 가능하다. $\ell^1$ 처럼 쌍대가 분리 가능하지 않은 공간에는 수축 기저가 없다.
- 무조건 기저가 없는 공간. $L^1\lbrack 0,1\rbrack$ 은 $c_0$ 와 동형인 부분공간을 갖지 않으므로, 무조건 기저가 있다면 그것이 유계 완비이고 $L^1\lbrack 0,1\rbrack$ 이 어떤 쌍대 공간과 동형이 된다. $L^1\lbrack 0,1\rbrack$ 은 어떤 쌍대 공간과도 동형이 아니므로 무조건 기저가 없다[^3].

[^1]: R. C. James, "Bases and reflexivity of Banach spaces", Annals of Mathematics 52 (1950), 518–527.
[^2]: R. C. James, "A non-reflexive Banach space isometric with its second conjugate space", Proceedings of the National Academy of Sciences 37 (1951), 174–177.
[^3]: F. Albiac, N. J. Kalton, *Topics in Banach Space Theory*, Graduate Texts in Mathematics 233, Springer (2006), 3장.

# 연관 문서

## 선수지식

- [Schauder 기저](schauder-bases.md)
- [반사 공간](reflexive-spaces.md)

## 더 알아보기

아직 연결한 문서가 없다.

#functional_analysis #analysis
