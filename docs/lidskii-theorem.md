# Lidskii 정리

# 개요

**Lidskii 정리(Lidskii's theorem)** 는 무한 차원 [Hilbert 공간](hilbert-spaces.md)의 대각합류 작용소에서 대각합이 고윳값의 합과 같다는 정리다. 행렬이면 대각 성분의 합과 고윳값의 합이 같지만, 무한 차원에서는 고유벡터가 하나도 없는 작용소가 있어 같은 논증을 쓸 수 없다. 이 정리는 그런 작용소까지 포함해 대각합을 고윳값만으로 계산하게 하고, 그래서 [Fredholm 행렬식](fredholm-determinant.md)을 고윳값의 곱으로 쓸 수 있다.

# 직관

모든 성분이 $1$ 인 $2\times 2$ 행렬은 대각 성분이 $1,1$ 이고 고윳값이 $2,0$ 이다. 고유벡터는 $(1,1)$ 과 $(1,-1)$ 이다. 대각 성분과 고윳값은 다르지만 합은 둘 다 $2$ 다. 행렬을 정규직교기저를 바꿔 위삼각 꼴로 만들면 대각 성분이 고윳값이 되고, 대각 성분의 합은 기저를 바꿔도 같으므로 두 합이 같다.

무한 차원에서는 위삼각 꼴을 만들 고유벡터가 없을 수 있다. 수열 공간 $\ell^2$ 의 표준기저 $e_1,e_2,\dots$ 에서 $Se_n=2^{-n}e_{n+1}$ 로 정한 작용소를 본다. $Sx=\lambda x$ 이고 $\lambda\ne 0$ 이면 $Sx$ 의 첫 좌표가 $0$ 이므로 $x$ 의 첫 좌표가 $0$ 이고, 같은 계산을 되풀이하면 $x=0$ 이다. 그래서 $S$ 에는 $0$ 이 아닌 고윳값이 없다.

$S$ 의 대각 성분 $\langle Se_n,e_n\rangle$ 은 모두 $0$ 이므로 대각합도 $0$ 이고 고윳값의 합(빈 합)과 같다. 그러나 다른 정규직교기저를 잡으면 $S$ 의 대각 성분이 $0$ 이 아닐 수 있다. Lidskii 정리는 어느 기저에서 더해도 대각합이 고윳값의 합과 같다는 것을, 고윳값이 없는 경우까지 보장한다.

# 정의

## 대각합류와 대각합

$H$ 를 가분 Hilbert 공간이라 한다. 콤팩트 작용소 $A$ 의 특이값 $s_1\ge s_2\ge\cdots$ 의 합이 유한하면 $A$ 를 **대각합류(trace class)** 작용소라 하고, 그 모임을 $\mathcal S_1$ 로 쓴다. 이것은 [Schatten 아이디얼](schatten-ideals.md)의 $p=1$ 인 경우다. $A\in\mathcal S_1$ 의 **대각합(trace)** 은 정규직교기저 $\lbrace e_n\rbrace$ 에 대해 다음 값이다. 합은 모든 $n$ 에 걸친다.

$$
\mathrm{tr}(A)=\sum\langle Ae_n,e_n\rangle
$$

이 급수는 절대수렴하고 값은 기저에 의존하지 않는다. 직관 절의 $S$ 는 $S^\ast Se_n=4^{-n}e_n$ 이므로 특이값이 $2^{-n}$ 이고, 합이 $1$ 이어서 대각합류다.

## 대수적 중복도

콤팩트 작용소 $A$ 의 $0$ 이 아닌 고윳값 $\lambda$ 에 대해 $\ker(A-\lambda)^k$ 들의 합집합은 유한 차원이다. 그 차원을 $\lambda$ 의 **대수적 중복도(algebraic multiplicity)** 라 한다. 고윳값을 대수적 중복도만큼 되풀이해 $\lambda_1,\lambda_2,\dots$ 로 늘어놓는다.

$0$ 이 아닌 고윳값이 없는 콤팩트 작용소, 곧 스펙트럼이 $\lbrace 0\rbrace$ 인 작용소를 **준멱영(quasinilpotent)** 이라 한다. 직관 절의 $S$ 는 준멱영이다.

# 성질

## Weyl 부등식

$A\in\mathcal S_1$ 이면 고윳값과 특이값 사이에 다음 부등식이 성립한다. 합은 모든 $n$ 에 걸친다.

$$
\sum\vert\lambda_n\vert\le\sum s_n=\Vert A\Vert_1
$$

행렬에서 이것은 [Weyl 다수화 정리](weyl-majorant-theorem.md)의 따름이고, 작용소에서는 고유벡터들이 생성하는 유한 차원 불변 부분공간으로 제한해 같은 부등식을 얻는다. 그래서 $\lambda_n$ 들의 합이 절대수렴한다.

## Lidskii 정리

$A\in\mathcal S_1$ 이면 다음 등식이 성립한다[^1]. 합은 모든 $n$ 에 걸친다.

$$
\mathrm{tr}(A)=\sum\lambda_n
$$

자기수반이거나 정규인 작용소에서는 고유벡터의 정규직교기저에서 대각합을 계산하면 바로 나온다. 정리의 내용은 이 조건이 필요 없다는 것이다. $A$ 가 준멱영이면 $\mathrm{tr}(A)=0$ 이 따라 나온다.

증명은 Fredholm 행렬식 $d(z)=\det(I+zA)$ 에서 시작한다. 이 함수는 외대수 위의 대각합으로 정의되는 $z$ 의 전해석함수이고, 영점이 $-1/\lambda_n$ 이며 중복도가 대수적 중복도와 같다. 모든 $\varepsilon\gt 0$ 에 대해 $\vert d(z)\vert\le C_\varepsilon e^{\varepsilon\vert z\vert}$ 이다($A$ 를 유한계수 작용소와 $1$ 노름이 작은 작용소로 나누어 얻는다). [Weierstrass 인수분해 정리](weierstrass-factorization.md)의 Hadamard 인수분해와 Weyl 부등식으로 다음 등식을 얻는다. 곱은 모든 $n$ 에 걸친다.

$$
d(z)=e^{bz}\prod(1+z\lambda_n)
$$

성장 조건에서 $b=0$ 이다. $z=0$ 에서 미분하면 $d'(0)=\mathrm{tr}(A)$ 와 $\lambda_n$ 들의 합이 같다.

## 대각합류 밖에서 생기는 실패

Hilbert–Schmidt 작용소, 곧 특이값의 제곱합이 유한한 작용소에서는 대각합이 기저에 따라 수렴하지 않거나 값이 달라진다. $L^2\lbrack 0,1\rbrack$ 에서 $(Vf)(x)=\int_0^x f(t)\thinspace dt$ 로 정한 Volterra 작용소(Volterra operator)는 준멱영이고 특이값이 다음 값이다.

$$
s_n=\frac{2}{(2n-1)\pi}
$$

특이값의 제곱의 합은 유한하지만 합은 발산하므로 $V$ 는 대각합류가 아니다. 이 경우에는 Lidskii 정리 대신 $\det\nolimits_2(I+zA)$ 같은 정규화 행렬식을 쓴다.

# 활용

- Fredholm 행렬식의 곱 표현. Fredholm 행렬식의 정의 급수가 $1+z\lambda_n$ 들의 곱과 같다는 것이 이 정리의 증명과 같은 계산으로 나오고, [결정점과정](determinantal-point-process.md)의 간격 확률 계산에서 쓰인다.
- 적분 작용소의 대각합. 연속인 핵 $K$ 로 정의된 적분 작용소가 대각합류이면 대각합이 $\int K(x,x)\thinspace dx$ 이고, 이 정리로 그 값이 고윳값의 합이다[^1]. 정규가 아닌 적분 작용소의 고윳값 합을 핵의 대각선 적분으로 계산할 수 있다.
- [Banach 공간](banach-spaces.md) 위의 같은 공식. Grothendieck 은 Banach 공간 위의 [핵 작용소](nuclear-operators.md)에서 차수 $2/3$ 인 것에 대해 같은 대각합 공식을 증명했다[^2].

[^1]: B. Simon, *Trace Ideals and Their Applications*, 2nd ed., American Mathematical Society, 2005, Chapter 3.

[^2]: A. Grothendieck, Produits tensoriels topologiques et espaces nucléaires, *Memoirs of the American Mathematical Society* 16 (1955).

# 연관 문서

## 선수지식

- [Schatten 아이디얼](schatten-ideals.md)

## 더 알아보기

아직 연결한 문서가 없다.

#functional_analysis #analysis #linear_algebra
