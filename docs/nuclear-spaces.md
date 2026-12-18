# 핵 공간

# 개요

**핵 공간(nuclear space)** 은 연속 반노름 사이의 표준 사상이 모두 [핵 작용소](nuclear-operators.md)인 국소볼록 공간이다. 시간마다 서로 독립인 정규분포 값을 갖는 백색 잡음을 무작위 함수로 만들려고 하면, 그 함수는 제곱적분 가능한 함수의 공간에 들어가지 않는다. 급감소 함수의 공간 $\mathcal S$ 는 핵 공간이고, 그 쌍대인 완만한 [Schwartz 분포](schwartz-distributions.md)의 공간에서는 Minlos 정리가 백색 잡음의 확률측도를 준다.

# 직관

$\lbrack 0,1\rbrack$ 위의 백색 잡음 $W$ 를 만들고 싶다. 원하는 성질은 시험함수 $f$ 마다 $W(f)$ 가 평균 $0$, 분산 $\Vert f\Vert_{L^2}^2$ 인 정규분포를 따르고, 직교하는 $f$, $g$ 에서 $W(f)$, $W(g)$ 가 독립인 것이다.

$L^2\lbrack 0,1\rbrack$ 의 정규직교기저 $e_1,e_2,\dots$ 를 잡고 $\xi_k=W(e_k)$ 로 두면 $\xi_k$ 는 서로 독립인 표준정규 확률변수다. $W$ 가 $L^2$ 의 원소라면 $W$ 는 $\xi_ke_k$ 를 모든 $k$ 에 걸쳐 더한 것이고, $\Vert W\Vert^2$ 은 $\xi_k^2$ 을 모든 $k$ 에 걸쳐 더한 값이다. [큰 수의 법칙](law-of-large-numbers.md)에서 $\xi_1^2+\dots+\xi_N^2$ 은 약 $N$ 이므로 이 합은 확률 $1$ 로 발산한다. $W$ 는 $L^2$ 에 들어가지 않는다.

좌표에 가중치를 준 길이, 곧 $\xi_k^2/k^2$ 을 모든 $k$ 에 걸쳐 더한 값은 평균이 $1/k^2$ 의 합으로 유한하므로 확률 $1$ 로 유한하다. 그래서 $W$ 는 이 약한 길이로 완비화한 더 큰 공간에는 들어간다. 원래 길이에서 약한 길이로 가는 사상은 $e_k$ 를 $1/k$ 배 하는 사상이고, 그 배율의 제곱합이 유한하다. 핵 공간은 이런 사상이 어느 반노름에서 출발해도 존재하는 공간이다.

# 정의

## 핵 공간

$E$ 가 국소볼록 공간이고 $p$ 가 $E$ 의 연속 반노름이면, $E/p^{-1}(0)$ 을 $p$ 로 완비화한 [Banach 공간](banach-spaces.md)을 $E_p$ 라 한다. $q\ge p$ 이면 표준 사상 $E_q\to E_p$ 가 있다. 모든 연속 반노름 $p$ 에 대해 $q\ge p$ 인 연속 반노름 $q$ 가 있어 $E_q\to E_p$ 가 핵 작용소이면 $E$ 를 핵 공간이라 한다. A. Grothendieck 이 이 개념을 도입했다[^1].

반노름이 모두 내적에서 오는 경우에는 핵 작용소 대신 Hilbert–Schmidt 작용소로 정의해도 같다. Hilbert–Schmidt 작용소 둘을 합성하면 핵 작용소가 되기 때문이다.

## 급감소 함수의 공간

Hermite 함수 $h_0,h_1,\dots$ 는 $L^2(\mathbb R)$ 의 정규직교기저다. 함수 $f$ 를 $a_kh_k$ 의 합으로 전개하면, $f$ 가 급감소 함수일 필요충분조건은 모든 $p$ 에서 다음 반노름이 유한한 것이다.

$$
\Vert f\Vert_p^2=\sum(2k+1)^{2p}a_k^2
$$

합은 모든 $k\ge 0$ 에 걸친다. $\Vert\cdot\Vert_{p+1}$ 에서 $\Vert\cdot\Vert_p$ 로 가는 표준 사상은 $h_k$ 를 $(2k+1)^{-1}$ 배 하는 사상과 같고, $(2k+1)^{-2}$ 의 합이 유한하므로 Hilbert–Schmidt 작용소다. 그래서 $\mathcal S(\mathbb R)$ 는 핵 공간이다. 쌍대 $\mathcal S'(\mathbb R)$ 는 어떤 $p$ 에서 $(2k+1)^{-2p}b_k^2$ 의 합이 유한한 계수열 $b_k$ 전체다.

## 특성 범함수

$E'$ 위의 확률측도 $\mu$ 에 대해, $f\in E$ 에서 정의한 다음 함수를 $\mu$ 의 **특성 범함수(characteristic functional)** 라 한다.

$$
\chi(f)=\int_{E'}e^{i\langle\omega,f\rangle}\thinspace d\mu(\omega)
$$

$f$ 를 하나 고정하면 $\chi(tf)$ 는 확률변수 $\langle\omega,f\rangle$ 의 [특성함수](characteristic-functions.md)다. 백색 잡음에 바라는 특성 범함수는 $\chi(f)=e^{-\Vert f\Vert_{L^2}^2/2}$ 이다.

# 성질

## 무한 차원 노름 공간의 배제

노름 공간 $E$ 가 핵 공간이면 $E$ 의 노름 $p$ 에 대해 $q\ge p$ 를 골랐을 때 $q$ 와 $p$ 는 동치이므로, 항등사상이 핵 작용소다. 핵 작용소는 콤팩트하고, 항등사상이 콤팩트한 노름 공간은 유한 차원이다. 그래서 무한 차원 Banach 공간과 [Hilbert 공간](hilbert-spaces.md)은 핵 공간이 아니다.

## 무조건 수렴과 절대 수렴

Fréchet 공간 $E$ 가 핵 공간인 것과, $E$ 에서 무조건 수렴하는 모든 급수가 절대 수렴하는 것은 동치다[^2]. 무한 차원 Banach 공간에는 무조건 수렴하지만 절대 수렴하지 않는 급수가 있다는 Dvoretzky–Rogers 정리(Dvoretzky–Rogers theorem)와 짝을 이룬다.

## 핵 정리

$E$, $F$ 가 핵 공간이면 $E$ 에서 $F'$ 로 가는 연속 선형사상과 완비 텐서곱 $E\hat\otimes F$ 위의 연속 선형범함수가 일대일로 대응한다. $E=F=C_c^\infty$ 인 경우가 [Schwartz 핵 정리](schwartz-kernel-theorem.md)다.

## Minlos 정리

$E$ 가 핵 Fréchet 공간이고 $\chi:E\to\mathbb C$ 가 다음 세 조건을 만족하면, $E'$ 위에 특성 범함수가 $\chi$ 인 확률측도가 하나 있다[^3].

- $\chi$ 는 연속이다.
- $\chi$ 는 양정치다. 곧 $f_1,\dots,f_n\in E$ 와 복소수 $c_1,\dots,c_n$ 에 대해 $c_j\overline{c_k}\thinspace\chi(f_j-f_k)$ 를 모든 $j$, $k$ 에 걸쳐 더한 값이 $0$ 이상이다.
- $\chi(0)=1$ 이다.

증명은 두 단계다. 유한 개의 $f_1,\dots,f_n$ 에서 $\chi$ 를 제한하면 Bochner 정리로 $(\langle\omega,f_1\rangle,\dots,\langle\omega,f_n\rangle)$ 의 분포가 정해지고, Kolmogorov 확장 정리로 $E$ 위의 모든 선형범함수의 공간에 측도가 생긴다. $\chi$ 의 연속성과 Hilbert–Schmidt 사상을 써서 $\langle\omega,e_k\rangle^2\sigma_k^2$ 을 모든 $k$ 에 걸쳐 더한 값의 평균이 유한함을 보이면, 이 측도가 연속 선형범함수 $E'$ 위에 놓인다. 직관 절의 가중치 $1/k$ 가 이 $\sigma_k$ 다.

$E=\mathcal S(\mathbb R)$, $\chi(f)=e^{-\Vert f\Vert_{L^2}^2/2}$ 이면 이 정리가 $\mathcal S'(\mathbb R)$ 위의 백색 잡음 측도를 준다.

## Hilbert 공간의 경우

$E$ 가 무한 차원 Hilbert 공간 $H$ 이면 Minlos 정리가 성립하지 않는다. $\chi(f)=e^{-\Vert f\Vert^2/2}$ 는 연속이고 양정치이며 $\chi(0)=1$ 이지만, 직관 절의 계산대로 $H$ 위에 이 특성 범함수를 갖는 확률측도는 없다. V. V. Sazonov 는 $H$ 에서 $\chi$ 가 확률측도의 특성 범함수인 것이, 대각합류 작용소로 정해지는 더 약한 위상에서 $\chi$ 가 연속인 것과 동치임을 보였다[^4].

# 활용

- 백색 잡음 해석. 직관 절의 백색 잡음 측도 위에서 확률변수를 $\langle\omega,f\rangle$ 의 함수로 다루는 T. Hida 의 해석이 이 측도에서 시작한다.
- Gauss 자유장. 특성 범함수 $\exp\bigl(-\langle f,(-\Delta+m^2)^{-1}f\rangle/2\bigr)$ 에 Minlos 정리를 쓰면 $\mathcal S'(\mathbb R^d)$ 위의 질량 $m$ 인 Gauss 자유장이 나온다. Euclid 양자장론은 이 측도를 출발점으로 상호작용하는 장의 측도를 만든다.
- 확률 편미분방정식. 시공간 백색 잡음을 원천항으로 두는 방정식의 해를 분포값 확률과정으로 다룰 때, 잡음과 해가 사는 공간으로 핵 공간의 쌍대를 쓴다.

[^1]: A. Grothendieck, "Produits tensoriels topologiques et espaces nucléaires", *Memoirs of the American Mathematical Society* 16 (1955).

[^2]: A. Pietsch, *Nuclear Locally Convex Spaces*, Springer (1972).

[^3]: R. A. Minlos, "Generalized random processes and their extension to a measure", *Trudy Moskovskogo Matematicheskogo Obshchestva* 8 (1959).

[^4]: V. V. Sazonov, "A remark on characteristic functionals", *Theory of Probability and Its Applications* 3 (1958).

# 연관 문서

## 선수지식

- [핵 작용소](nuclear-operators.md)
- [특성함수](characteristic-functions.md)

## 더 알아보기

아직 연결한 문서가 없다.

#functional_analysis #probability #analysis
