# Rademacher type

# 개요

**Rademacher type(Rademacher type)** 은 벡터에 무작위로 부호를 정해 더했을 때 합이 얼마나 빨리 자라는지로 [Banach 공간](banach-spaces.md)을 나누는 성질이다. 표준 단위벡터 $n$ 개에 동전을 던져 $\pm$ 부호를 정해 더하면, 보통의 Euclid 길이로 잰 합은 평균적으로 $\sqrt n$ 정도이지만 좌표 절댓값의 합으로 재면 부호와 상관없이 $n$ 이다. type 은 이 합의 크기를 $n^{1/p}$ 로 위에서 묶을 수 있는 지수 $p$ 로 공간을 분류한다.

# 직관

[Hilbert 공간](hilbert-spaces.md)에서는 평행사변형 법칙으로 다음 등식이 성립한다.

$$
E\Bigl\Vert\sum\varepsilon_jx_j\Bigr\Vert^2=\sum\Vert x_j\Vert^2
$$

두 합은 $j=1$ 부터 $n$ 까지 걸친다. 부호가 독립이고 평균이 $0$ 이므로 전개하면 교차항이 사라지고, 무작위 부호 합의 크기는 단위벡터 $n$ 개에서 $\sqrt n$ 이다.

$\ell^1$ 에서 표준 단위벡터 $e_1,\dots,e_n$ 에 부호 $\varepsilon_j$ 를 곱해 더한 합을 $s$ 라 하면, 부호가 어떻든 $\Vert s\Vert_1=n$ 이다. 합이 $\sqrt n$ 이 아니라 $n$ 으로 자라므로 상쇄가 전혀 일어나지 않는다. $\ell^\infty$ 에서는 반대로 $\Vert s\Vert_\infty=1$ 이어서 합이 전혀 자라지 않는다.

같은 단위벡터 $n$ 개의 무작위 부호 합이 공간에 따라 $1$, $\sqrt n$, $n$ 사이에서 자란다. 위에서 $n^{1/p}$ 로 묶이는 것이 type $p$, 아래에서 $n^{1/q}$ 로 묶이는 것이 cotype $q$ 다.

# 정의

$X$ 를 Banach 공간이라 하고, 서로 독립이고 각각 확률 $1/2$ 로 $\pm1$ 인 [확률변수](random-variables.md) $\varepsilon_1,\varepsilon_2,\dots$ 를 Rademacher 열(Rademacher sequence)이라 한다.

$1\le p\le 2$ 일 때 상수 $T$ 가 있어 모든 유한 개의 $x_1,\dots,x_n\in X$ 에서 다음 부등식이 성립하면 $X$ 가 **type $p$(type p)** 라 한다.

$$
\Bigl(E\Bigl\Vert\sum\varepsilon_jx_j\Bigr\Vert^2\Bigr)^{1/2}\le T\Bigl(\sum\Vert x_j\Vert^p\Bigr)^{1/p}
$$

$2\le q\lt\infty$ 일 때 상수 $C$ 가 있어 다음 부등식이 성립하면 $X$ 가 **cotype $q$(cotype q)** 라 한다.

$$
\Bigl(\sum\Vert x_j\Vert^q\Bigr)^{1/q}\le C\Bigl(E\Bigl\Vert\sum\varepsilon_jx_j\Bigr\Vert^2\Bigr)^{1/2}
$$

두 부등식에서 합은 모두 $j=1$ 부터 $n$ 까지 걸친다.

- 직관 절의 등식으로 Hilbert 공간은 $T=1$ 로 type $2$ 이고 $C=1$ 로 cotype $2$ 다.
- $\ell^1$ 에서 $x_j=e_j$ 로 두면 좌변이 $n$, type $p$ 의 우변이 $Tn^{1/p}$ 이므로 $p\gt 1$ 에서는 type $p$ 가 아니다.
- $\ell^\infty$ 에서 $x_j=e_j$ 로 두면 cotype $q$ 의 좌변이 $n^{1/q}$, 우변이 $C$ 이므로 어떤 $q\lt\infty$ 에서도 cotype $q$ 가 아니다.

# 성질

## 가능한 지수의 범위

삼각부등식으로 모든 Banach 공간은 type $1$ 이다. 같은 벡터 $x\ne 0$ 을 $n$ 번 쓰면 [Khintchine 부등식](khintchine-inequality.md)으로 무작위 부호 합이 $\sqrt n\Vert x\Vert$ 정도로 자라므로 $p\gt 2$ 인 type 과 $q\lt 2$ 인 cotype 은 성립하지 않는다.

## Kahane 부등식

Kahane 부등식(Kahane's inequality)에 따르면 $0\lt p,q\lt\infty$ 마다 상수 $K_{p,q}$ 가 있어 모든 Banach 공간 $X$ 와 $x_j\in X$ 에서 다음 부등식이 성립한다[^1].

$$
\Bigl(E\Bigl\Vert\sum\varepsilon_jx_j\Bigr\Vert^p\Bigr)^{1/p}\le K_{p,q}\Bigl(E\Bigl\Vert\sum\varepsilon_jx_j\Bigr\Vert^q\Bigr)^{1/q}
$$

따라서 정의의 지수 $2$ 를 어느 $0\lt r\lt\infty$ 로 바꿔도 같은 type 과 cotype 이 나온다. 스칼라에서는 Khintchine 부등식이 이 동등성과 함께 $\ell^2$ 노름과 동등하다는 사실도 준다. 벡터에서는 직관 절의 $\ell^1$ 과 $\ell^\infty$ 예처럼 $\ell^2$ 노름과 동등하지 않다.

증명은 꼬리 확률을 추정하는 데서 시작한다. 무작위 부호 합을 $S$ 라 하고, $S$ 의 독립 사본 두 개를 더하는 대칭화와 Lévy 부등식(Lévy's inequality)으로 $P(\Vert S\Vert\gt 3t)$ 를 $P(\Vert S\Vert\gt t)^2$ 의 상수배로 누르는 부등식을 얻는다. 그러면 이것을 반복해 $\Vert S\Vert$ 의 꼬리가 중앙값의 배수에서 기하급수로 줄어든다.

## Hilbert 공간과 Kwapień 정리

Hilbert 공간은 직관 절의 등식으로 type $2$ 이고 cotype $2$ 다. 역으로 type $2$ 이고 cotype $2$ 인 Banach 공간은 Hilbert 공간과 동형이다(Kwapień 정리, Kwapień's theorem)[^2]. 노름이 내적에서 오는지를 무작위 부호 합의 크기만으로 판정할 수 있다.

## Lᵖ 공간의 type 과 cotype

$1\le p\lt\infty$ 에서 [Lᵖ 공간](lp-spaces.md) $L^p(\mu)$ 의 type 과 cotype 은 다음 표의 값이다.

| 범위 | type | cotype |
| --- | --- | --- |
| $1\le p\le 2$ | $p$ | $2$ |
| $2\le p\lt\infty$ | $2$ | $p$ |

$p\ge 2$ 의 경우는 이렇게 증명한다. 점마다 Khintchine 부등식을 쓰고 $\omega$ 에 대해 적분하면 다음 부등식이 나온다.

$$
E\Bigl\Vert\sum\varepsilon_jf_j\Bigr\Vert_p^p=\int E\Bigl\vert\sum\varepsilon_jf_j(\omega)\Bigr\vert^p\thinspace d\mu(\omega)\le B_p^p\int\Bigl(\sum\vert f_j\vert^2\Bigr)^{p/2}d\mu
$$

합은 모두 $j$ 에 걸친다. $\vert f_j\vert^2$ 을 모두 더한 함수를 $g$ 라 하면 우변의 적분은 $\Vert g\Vert_{p/2}^{p/2}$ 이다. $p/2\ge 1$ 이므로 $L^{p/2}$ 의 삼각부등식으로 $\Vert g\Vert_{p/2}$ 는 $\Vert f_j\Vert_p^2$ 의 합 이하다. 이것이 type $2$ 다.

하계 쪽은 Khintchine 하계와, $g^{p/2}$ 가 $\vert f_j\vert^p$ 의 합 이상이라는 사실에서 다음 부등식이 나온다.

$$
E\Bigl\Vert\sum\varepsilon_jf_j\Bigr\Vert_p^p\ge A_p^p\sum\Vert f_j\Vert_p^p
$$

Kahane 부등식으로 지수를 $2$ 로 바꾸면 cotype $p$ 다.

$L^1$ 은 type $1$ 보다 나은 type 을 갖지 않고, $\ell^\infty$ 와 $c_0$ 은 유한한 cotype 을 갖지 않는다.

## Maurey–Pisier 정리

Banach 공간 $X$ 가 $1$ 보다 큰 type 을 갖지 않는 것은 $X$ 가 $\ell^1_n$ 들을 균등하게 포함하는 것, 곧 상수 $c$ 가 있어 모든 $n$ 에서 $\ell^1_n$ 과 $c$-동형인 부분공간을 갖는 것과 동치다. 유한한 cotype 을 갖지 않는 것은 $\ell^\infty_n$ 들을 균등하게 포함하는 것과 동치다[^3]. 직관 절의 $\ell^1$ 과 $\ell^\infty$ 가 type 과 cotype 이 나빠지는 유일한 원인이다.

# 활용

- Banach 공간 값 확률변수의 극한정리. $X$ 가 type $2$ 인 것과, 평균 $0$ 이고 $E\Vert Y\Vert^2\lt\infty$ 인 모든 $X$ 값 확률변수 $Y$ 의 독립 사본에서 [중심극한정리](central-limit-theorem.md)가 성립하는 것이 동치다(Hoffmann-Jørgensen–Pisier)[^4].
- 작용소의 분해. $X$ 가 type $2$ 이고 $Y$ 가 cotype $2$ 이면 [유계 작용소](bounded-operators.md) $X\to Y$ 는 Hilbert 공간을 거쳐 분해된다(Kwapień–Maurey 분해 정리). $X=Y$ 인 항등사상에 쓰면 Kwapień 정리가 된다.

[^1]: J.-P. Kahane, *Some Random Series of Functions*, Heath, 1968; 2nd ed., Cambridge University Press, 1985, Chapter 2.
[^2]: S. Kwapień, Isomorphic characterizations of inner product spaces by orthogonal series with vector valued coefficients, *Studia Mathematica* 44 (1972), 583–595.
[^3]: B. Maurey, G. Pisier, Séries de variables aléatoires vectorielles indépendantes et propriétés géométriques des espaces de Banach, *Studia Mathematica* 58 (1976), 45–90.
[^4]: J. Hoffmann-Jørgensen, G. Pisier, The law of large numbers and the central limit theorem in Banach spaces, *Annals of Probability* 4 (1976), 587–599.

# 연관 문서

## 선수지식

- [Banach 공간](banach-spaces.md)
- [Khintchine 부등식](khintchine-inequality.md)

## 더 알아보기

- [Gurarii–Kadec–Macaev 정리](gurarii-kadec-macaev-theorem.md)

#functional_analysis #probability #analysis
