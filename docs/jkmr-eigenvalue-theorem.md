# Johnson–König–Maurey–Retherford 고윳값 정리

# 개요

**Johnson–König–Maurey–Retherford 고윳값 정리(Johnson–König–Maurey–Retherford eigenvalue theorem)** 는 [Banach 공간](banach-spaces.md) 위의 $p$ 합 작용소의 고윳값을 $p$ 제곱해 더한 값이 유한하다는 정리다. 연속함수의 공간 $C\lbrack 0,1\rbrack$ 위에서 적분 작용소의 고윳값이 얼마나 빨리 $0$ 으로 가는지 알고 싶어도, 이 공간에는 내적이 없어 행렬 성분의 제곱합으로 고윳값을 누르는 [Hilbert 공간](hilbert-spaces.md)의 방법을 바로 쓸 수 없다. 이 정리는 작용소를 Hilbert 공간을 거치는 두 작용소로 쪼개 그 방법을 옮겨 오고, 고윳값의 크기를 $p$ 합 노름 하나로 누른다.

# 직관

$C\lbrack 0,1\rbrack$ 위의 작용소 $T$ 를 다음 식으로 둔다.

$$
(Tf)(x)=\int_0^1\min(x,y)\thinspace f(y)\thinspace dy
$$

$Tf=\lambda f$ 를 두 번 미분하면 $-\lambda f''=f$, $f(0)=0$, $f'(1)=0$ 이 나온다. 해는 $f(x)=\sin\bigl((n-1/2)\pi x\bigr)$ 이고 고윳값은 $\lambda_n=\bigl((n-1/2)\pi\bigr)^{-2}$ 이다.

고윳값을 구하지 않고 그 제곱합을 누르려 한다. $T$ 를 두 단계로 나눈다. $J$ 는 연속함수를 $L^2\lbrack 0,1\rbrack$ 의 원소로 보는 포함사상이고, $S$ 는 $L^2$ 의 함수 $g$ 를 연속함수 $\int_0^1\min(x,y)g(y)\thinspace dy$ 로 보내는 사상이다. 그러면 $T=SJ$ 이다.

순서를 바꾼 $JS$ 는 $L^2$ 위의 적분 작용소이고, 핵의 제곱을 적분한 값이 그 Hilbert–Schmidt 노름의 제곱이다. $JS$ 와 $SJ$ 는 $0$ 이 아닌 고윳값이 중복도까지 같다. Hilbert 공간에서는 고윳값의 제곱합이 Hilbert–Schmidt 노름의 제곱 이하이므로 다음 부등식이 나온다. 합은 모든 $n$ 에 걸친다.

$$
\sum\lambda_n^2\le\int_0^1\int_0^1\min(x,y)^2\thinspace dx\thinspace dy=\frac16
$$

이 계산에서 $J$ 가 한 일은 연속함수의 크기를 $L^2$ 노름으로 재도록 바꾼 것뿐이다. 그런 포함사상을 거치는 작용소가 $2$ 합 작용소이고, 정리는 이 쪼개기를 모든 $p$ 합 작용소로 넓힌다.

# 정의

$X$ 는 복소 Banach 공간이고 $T:X\to X$ 는 유계 선형 작용소다. $T$ 의 $p$ 합 노름 $\pi_p(T)$ 는 [절대합 작용소](absolutely-summing-operators.md) 문서의 것이다.

$T$ 가 콤팩트이면 $0$ 이 아닌 고윳값은 셀 수 있게 많고 $0$ 에만 모인다. 그 고윳값을 대수적 중복도만큼 되풀이해 절댓값이 줄어드는 순서로 늘어놓은 열을 $(\lambda_n(T))$ 로 쓴다. $p$ 합 작용소는 그 제곱이 콤팩트이므로 이 열이 정의된다.

**Johnson–König–Maurey–Retherford 고윳값 정리** 는 다음 진술이다[^1]. $1\le p\lt\infty$ 이고 $T$ 가 $p$ 합 작용소이면, $r=\max(p,2)$ 에 대해 다음 부등식이 성립한다. 합은 모든 $n$ 에 걸친다.

$$
\Bigl(\sum\vert\lambda_n(T)\vert^r\Bigr)^{1/r}\le\pi_r(T)\le\pi_p(T)
$$

직관 절의 $T$ 에서 포함사상 $J$ 는 $\pi_2(J)=1$ 이다. $S$ 의 노름은 $\min(x,\cdot)$ 의 $L^2$ 노름을 $x$ 에 대해 잡은 상한 $1/\sqrt3$ 이므로 $\pi_2(T)\le 1/\sqrt3$ 이다. 정리는 $\lambda_n^2$ 들의 합이 $1/3$ 이하라는 것을 주고, 직관 절의 Hilbert–Schmidt 계산은 더 작은 $1/6$ 을 준다.

# 성질

## p=2 의 증명

$T$ 가 $2$ 합 작용소이면 Pietsch 분해 정리로 $T=SJ$ 가 된다. 여기서 $J:X\to H$ 는 Hilbert 공간 $H$ 로 가는 $2$ 합 작용소이고 $\pi_2(J)\le\pi_2(T)$, $S:H\to X$ 는 노름이 $1$ 이하인 작용소다.

$JS:H\to H$ 는 Hilbert 공간 위의 $2$ 합 작용소이고, Hilbert 공간에서 $2$ 합 작용소는 Hilbert–Schmidt 작용소와 같고 두 노름도 같다. $JS$ 와 $SJ$ 는 $0$ 이 아닌 고윳값이 중복도까지 같다. 이것을 관련 작용소의 원리(principle of related operators)라 한다. Hilbert–Schmidt 작용소의 고윳값의 제곱합은 그 노름의 제곱 이하이므로, $\vert\lambda_n(T)\vert^2$ 들의 합은 $\pi_2(JS)^2$ 이하이고 이 값은 다시 $\pi_2(T)^2$ 이하다.

## p 가 2 보다 큰 경우

$p\gt 2$ 이면 $p$ 합 작용소가 Hilbert 공간을 거쳐 쪼개지지 않으므로 위 논증을 쓸 수 없다. 원 논문은 Pietsch 분해로 $T$ 를 $C(K)$ 에서 $L^p(\mu)$ 로 가는 포함사상을 거쳐 쓰고, 그 포함사상의 성질로 고윳값을 누른다[^1].

## 지수의 최적성

지수 $\max(p,2)$ 는 줄일 수 없다. $p\ge 2$ 이고 $\sigma\in\ell^p$ 이면 $\ell^\infty$ 위의 대각 작용소 $(x_n)\mapsto(\sigma_nx_n)$ 은 $p$ 합 작용소이고 고윳값이 $\sigma_n$ 이다. 그래서 고윳값 열이 $\ell^p$ 보다 작은 공간에 든다고 할 수 없다.

$p\lt 2$ 이면 지수가 $2$ 에 머문다. Hilbert 공간에서는 $p$ 합 작용소가 모두 Hilbert–Schmidt 작용소이고, 고윳값 열이 $\ell^2$ 의 임의의 원소인 대각 Hilbert–Schmidt 작용소가 있다.

## 핵 작용소의 고윳값

[핵 작용소](nuclear-operators.md)는 $1$ 합 작용소이므로 $p=1$ 인 경우가 적용된다. Banach 공간 위의 핵 작용소의 고윳값은 제곱합이 유한하다. 이 결론은 Grothendieck 이 먼저 얻었고, 지수 $2$ 는 줄일 수 없다[^2].

# 활용

- 적분 작용소의 고윳값 분포. $C(K)$ 나 $L^q$ 공간 위의 적분 작용소를 Hilbert 공간이나 $L^p$ 공간을 거치는 두 작용소로 쪼개 핵의 적분 크기로 고윳값의 합을 누른다[^2].
- 대각합의 정의. 고윳값의 합이 절대수렴하는 작용소 아이디얼에서는 고윳값의 합을 대각합으로 쓸 수 있는지를 묻는다. Hilbert 공간에서 그 답이 [Lidskii 정리](lidskii-theorem.md)이고, Banach 공간에서는 고윳값이 절대합을 갖는 아이디얼을 이 정리로 고른다[^2].

[^1]: W. B. Johnson, H. König, B. Maurey, J. R. Retherford, "Eigenvalues of p-summing and ℓp-type operators in Banach spaces", *Journal of Functional Analysis* 32 (1979), 353–380.

[^2]: H. König, *Eigenvalue Distribution of Compact Operators*, Operator Theory: Advances and Applications 16, Birkhäuser, 1986.

# 연관 문서

## 선수지식

- [절대합 작용소](absolutely-summing-operators.md)

## 더 알아보기

아직 연결한 문서가 없다.

#functional_analysis #analysis #linear_algebra
