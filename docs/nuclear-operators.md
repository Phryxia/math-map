# 핵 작용소

# 개요

**핵 작용소(nuclear operator)** 는 [Banach 공간](banach-spaces.md) 사이의 작용소 가운데, 계수가 $1$ 인 작용소들의 급수로 적었을 때 각 항의 크기의 합이 유한한 것이다. 적분 작용소 $(Kf)(s)=\int_0^1k(s,t)f(t)\thinspace dt$ 의 대각합을 핵의 대각선 적분 $\int_0^1k(t,t)\thinspace dt$ 로 정하고 싶을 때, 그 값이 작용소에서 정해지는지를 따지려면 이런 급수 표현이 있어야 한다.

핵 작용소는 이 급수 표현의 크기를 노름으로 삼고, 표현을 모은 공간을 사영 텐서곱으로 만들어 대각합과 고윳값을 Banach 공간에서 다룬다.

# 직관

$C\lbrack 0,1\rbrack$ 에서 $k(s,t)=st+s^2t^2$ 인 적분 작용소 $K$ 는 다음 식으로 쓰인다.

$$
(Kf)(s)=\Bigl(\int_0^1tf(t)\thinspace dt\Bigr)s+\Bigl(\int_0^1t^2f(t)\thinspace dt\Bigr)s^2
$$

$K$ 는 함수 $f$ 에서 수 두 개를 읽어 $s$ 와 $s^2$ 에 곱해 더한다. 상이 $s$ 와 $s^2$ 로 생성되는 $2$ 차원 공간이므로 $K$ 는 $2\times 2$ 행렬처럼 다룰 수 있고, 대각합은 $s$ 를 첫 번째 범함수에, $s^2$ 를 두 번째 범함수에 넣은 값의 합 $1/3+1/5=8/15$ 다. 이것은 $\int_0^1(t^2+t^4)\thinspace dt$, 곧 핵의 대각선 적분과 같다.

같은 $K$ 를 다른 범함수와 함수의 짝으로 적어도 유한 개의 항이면 대각합은 행렬의 대각합이므로 바뀌지 않는다. 핵을 $(st)^n/2^n$ 들을 $n\ge 1$ 에 걸쳐 더한 함수로 바꾸면 항이 무한히 많아진다. $n$ 번째 항의 범함수 $f\mapsto 2^{-n}\int_0^1t^nf(t)\thinspace dt$ 의 노름은 $1/((n+1)2^n)$, 함수 $s^n$ 의 최대 노름은 $1$ 이므로 항의 크기를 더한 값이 유한하고, 범함수에 함수를 넣은 값의 합도 절대수렴한다.

무한 급수에서는 같은 작용소의 다른 표현이 다른 합을 낼 수 있다. 항의 크기의 합이 유한한 표현을 갖는 작용소가 핵 작용소이고, 그 합이 표현과 무관한지는 공간의 [근사 성질](approximation-property.md)이 정한다.

# 정의

$X^\ast$ 는 $X$ 의 [쌍대 공간](dual-space.md)이고, $x^\ast\in X^\ast$, $y\in Y$ 에 대해 $x^\ast\otimes y$ 는 $x\mapsto x^\ast(x)y$ 인 계수 $1$ 작용소다. $\mathcal B(X,Y)$ 는 $X$ 에서 $Y$ 로 가는 [유계 작용소](bounded-operators.md) 전체다.

## 핵 작용소와 핵 노름

$T\in\mathcal B(X,Y)$ 에 대해 다음 두 조건을 만족하는 $x_n^\ast$, $y_n$ 이 있으면 $T$ 를 **핵 작용소** 라 한다. 두 합은 $n=1,2,\dots$ 에 걸친다.

$$
\begin{gathered}
T=\sum x_n^\ast\otimes y_n\cr
\sum\Vert x_n^\ast\Vert\thinspace\Vert y_n\Vert\lt\infty
\end{gathered}
$$

급수는 작용소 노름으로 수렴한다. 이런 표현 전체에 걸쳐 잡은 $\Vert x_n^\ast\Vert\Vert y_n\Vert$ 들의 합의 하한을 **핵 노름(nuclear norm)** $\nu(T)$ 라 하고, 핵 작용소 전체를 $\mathcal N(X,Y)$ 라 쓴다. 직관 절의 두 번째 $K$ 는 $\nu(K)$ 가 $1/((n+1)2^n)$ 들의 합 이하인 핵 작용소다.

## 사영 텐서곱

[텐서곱](tensor-products.md) $X\otimes Y$ 의 원소 $u$ 에 대해 다음 값을 **사영 노름(projective norm)** 이라 한다. 두 합은 $i=1,\dots,m$ 에 걸친다.

$$
\pi(u)=\inf\Bigl\lbrace\sum\Vert x_i\Vert\thinspace\Vert y_i\Vert:u=\sum x_i\otimes y_i\Bigr\rbrace
$$

$\pi$ 는 $X\otimes Y$ 의 노름이고 $\pi(x\otimes y)=\Vert x\Vert\Vert y\Vert$ 다. 그 완비화를 **사영 텐서곱(projective tensor product)** $X\hat\otimes_\pi Y$ 라 한다. $X\hat\otimes_\pi Y$ 의 원소는 모두 $\Vert x_n\Vert\Vert y_n\Vert$ 들의 합이 유한한 $x_n\otimes y_n$ 들의 합으로 적히고, $\pi$ 는 이런 표현에 걸친 하한이다.

## 표준 사상

$J:X^\ast\hat\otimes_\pi Y\to\mathcal B(X,Y)$ 는 $x_n^\ast\otimes y_n$ 들의 합을 같은 급수가 정하는 작용소로 보내는 사상이다. $J$ 의 상이 $\mathcal N(X,Y)$ 이고, $\nu$ 는 $X^\ast\hat\otimes_\pi Y$ 의 노름을 $J$ 의 핵으로 나눈 몫 노름이다.

# 성질

## 사영 텐서곱의 보편성

$X\times Y$ 에서 Banach 공간 $Z$ 로 가는 유계 쌍선형 사상 $\beta$ 는 $\tilde\beta(x\otimes y)=\beta(x,y)$ 인 유계 선형사상 $\tilde\beta:X\hat\otimes_\pi Y\to Z$ 로 하나씩 대응하고 $\Vert\tilde\beta\Vert=\Vert\beta\Vert$ 다. $Z$ 를 스칼라로 두면 쌍대 공간에 대한 다음 동형이 나온다.

$$
(X\hat\otimes_\pi Y)^\ast\cong\mathcal B(X,Y^\ast)
$$

$\ell^1\hat\otimes_\pi X$ 는 $\Vert x_n\Vert$ 들의 합이 유한한 $X$ 의 수열 공간 $\ell^1(X)$ 와 등거리 동형이다[^1].

## 아이디얼 성질과 콤팩트성

$T$ 가 핵 작용소이고 $A,B$ 가 유계이면 $ATB$ 도 핵 작용소이고 $\nu(ATB)\le\Vert A\Vert\nu(T)\Vert B\Vert$ 다. 표현의 각 항에 $A$ 와 $B$ 를 합성하면 된다.

핵 작용소는 [콤팩트 작용소](compact-operators.md)다. 표현의 처음 $N$ 항은 유한 계수 작용소이고, 나머지의 작용소 노름은 $n\gt N$ 인 항의 $\Vert x_n^\ast\Vert\Vert y_n\Vert$ 을 더한 값 이하이고 $N\to\infty$ 에서 $0$ 으로 가므로, $T$ 는 유한 계수 작용소의 노름 극한이다.

## 대각합과 근사 성질

$X^\ast\hat\otimes_\pi X$ 위에서 다음 등식으로 정한 $\mathrm{tr}$ 는 노름 $1$ 인 선형 범함수다. 두 합은 모든 $n$ 에 걸친다.

$$
\mathrm{tr}\Bigl(\sum x_n^\ast\otimes x_n\Bigr)=\sum x_n^\ast(x_n)
$$

이것이 작용소 $T=J(u)$ 의 대각합으로 정의되려면 $J(u)=0$ 이면 $\mathrm{tr}(u)=0$ 이어야 한다.

Grothendieck 은 $X$ 가 근사 성질을 가질 필요충분조건이 $J:X^\ast\hat\otimes_\pi X\to\mathcal B(X)$ 가 단사인 것임을 보였다[^2]. 이때 모든 핵 작용소의 대각합이 표현과 무관하게 정해진다.

$Y$ 가 근사 성질을 가지면 모든 $X$ 에서 $J:X^\ast\hat\otimes_\pi Y\to\mathcal B(X,Y)$ 가 단사다[^1]. 직관 절의 $C\lbrack 0,1\rbrack$ 은 근사 성질을 가지므로 두 번째 $K$ 의 대각합은 $1/((2n+1)2^n)$ 들의 합, 곧 $\int_0^1k(t,t)\thinspace dt$ 로 정해진다.

## Hilbert 공간의 경우

$H$ 가 [Hilbert 공간](hilbert-spaces.md)이면 $\mathcal N(H)$ 는 [Schatten 아이디얼](schatten-ideals.md)의 추적류 $\mathcal S_1$ 과 같고 $\nu(T)=\Vert T\Vert_1$ 이다. [특이값 분해](singular-value-decomposition.md)에서 $s_n\langle\cdot,e_n\rangle f_n$ 들을 더한 표현이 핵 노름을 이루는 표현이다.

## 고윳값

Grothendieck 은 Banach 공간 위의 핵 작용소의 0 이 아닌 고윳값 $\lambda_n$ 을 대수적 중복도만큼 늘어놓으면 $\vert\lambda_n\vert^2$ 들의 합이 유한함을 보였다[^2]. $\Vert x_n^\ast\Vert^{2/3}\Vert y_n\Vert^{2/3}$ 들의 합이 유한한 표현이 있으면 $\vert\lambda_n\vert$ 들의 합이 유한하고 대각합이 고윳값의 합과 같다.

Hilbert 공간에서는 추적류 작용소의 고윳값이 절대합을 갖고 대각합이 그 합과 같으며, 이것이 [Lidskii 정리](lidskii-theorem.md)다. Banach 공간에서는 지수 $2/3$ 이 필요하다.

# 활용

- Fredholm 이론. Grothendieck 은 근사 성질을 갖는 공간의 핵 작용소에 대해 [Fredholm 행렬식](fredholm-determinant.md) $\det(I+zT)$ 를 대각합으로 정의하고, $C\lbrack 0,1\rbrack$ 의 적분방정식에 대한 Fredholm 의 고전 이론을 이 틀로 다시 증명했다[^3].
- 벡터값 적분. $L^1(\mu)\hat\otimes_\pi X$ 는 $X$ 값 Bochner 적분 가능 함수의 공간 $L^1(\mu;X)$ 와 같다[^1]. 벡터값 함수의 적분을 스칼라 함수와 벡터의 텐서로 다룬다.
- [핵 공간](nuclear-spaces.md). 모든 연속 반노름 사이의 표준 사상이 핵 작용소인 국소볼록 공간이다. 매끄러운 함수의 공간과 [Schwartz 분포](schwartz-distributions.md)의 공간이 이 꼴이고, 두 변수 분포가 한 변수 분포의 텐서로 적힌다는 [Schwartz 핵 정리](schwartz-kernel-theorem.md)가 여기서 증명된다.

[^1]: R. A. Ryan, *Introduction to Tensor Products of Banach Spaces*, Springer (2002), 2 장과 4 장.

[^2]: A. Grothendieck, "Produits tensoriels topologiques et espaces nucléaires", Memoirs of the American Mathematical Society 16 (1955).

[^3]: A. Grothendieck, "La théorie de Fredholm", Bulletin de la Société Mathématique de France 84 (1956), 319–384.

# 연관 문서

## 선수지식

- [근사 성질](approximation-property.md)
- [Schatten 아이디얼](schatten-ideals.md)

## 더 알아보기

- [절대합 작용소](absolutely-summing-operators.md)
- [핵 공간](nuclear-spaces.md)

#functional_analysis #analysis #linear_algebra
