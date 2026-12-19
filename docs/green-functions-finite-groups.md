# 유한 Lie 형 군의 Green 함수

# 개요

**Green 함수(Green function)** 는 유한 Lie 형 군의 [Deligne–Lusztig 이론](deligne-lusztig-theory.md)이 만드는 지표 $R_{\mathbf T}^\theta$ 를 멱단 원소에 제한한 함수다. $\mathrm{GL}(2,\mathbb F_3)$ 에서 대각 성분이 $1$ 이고 오른쪽 위 성분이 $1$ 인 상삼각행렬 $u$ 위의 지표값을 구하려면, 대각 성분에 준 지표 $\theta$ 가 무엇이든 $u$ 가 고정하는 $\mathbb F_3$ 위의 직선을 세면 된다. 그런 직선은 $e_1$ 이 생성하는 하나뿐이라서 값은 $1$ 이다.

Green 함수는 이 계산을 상삼각행렬로 놓이지 않는 원환면까지 넓혀, 지표 $R_{\mathbf T}^\theta$ 의 값을 원환면마다 정해지는 정수값 함수 하나와 $\theta$ 의 값으로 나누어 적게 한다.

# 직관

$G=\mathrm{GL}(2,\mathbb F_3)$ 에서 대각행렬의 원환면 $\mathbf T_1$ 과 지표 $\theta=\theta_1\otimes\theta_2$ 를 둔다. $R_{\mathbf T_1}^\theta$ 는 상삼각행렬의 부분군 $B$ 에서 유도한 지표이고, 유도 지표의 값은 $g$ 가 고정하는 잉여류 $xB$ 마다 $\theta(x^{-1}gx)$ 를 더한 것이다. $G/B$ 는 $\mathbb F_3^2$ 의 직선 $4$ 개와 같다.

멱단 원소 $u$ 가 직선 $xB$ 를 고정하면 $x^{-1}ux$ 는 대각 성분이 $1$ 인 상삼각행렬이고 $\theta$ 의 값이 $1$ 이다. 그래서 $R_{\mathbf T_1}^\theta(u)$ 는 $u$ 가 고정하는 직선의 개수이고 $\theta$ 가 들어가지 않는다. 항등원은 직선 $4$ 개를 모두 고정해 값이 $4$ 이고, 개요의 $u$ 는 하나만 고정해 값이 $1$ 이다.

$\mathbb F_9^\times$ 로 된 원환면 $\mathbf T_2$ 에서는 고정된 직선의 개수 대신 $\overline{\mathbb F_3}$ 위의 직선 가운데 $\mathbb F_3$ 위에서 정의되지 않은 것들, 곧 사영직선에서 점 $4$ 개를 뺀 곡선 $X$ 를 쓴다. 사영직선의 [에탈 코호몰로지](etale-cohomology.md)는 차수 $0$ 과 $2$ 에 한 차원씩 있고 $G$ 가 둘 다에 자명하게 작용하므로, $g$ 의 Lefschetz 수는 사영직선에서 $2$ 다. 여기서 뺀 점 $4$ 개 가운데 $g$ 가 고정하는 것의 개수를 빼면 $X$ 위의 Lefschetz 수가 나온다.

항등원은 $2-4=-2$, $u$ 는 $2-1=1$ 이다. 이 두 값이 항등원과 $u$ 에서 $R_{\mathbf T_2}^\theta$ 가 갖는 값이고, 여기에도 $\theta$ 가 들어가지 않는다.

# 정의

## Green 함수

$\mathbf G$, $F$, $G^F$, $F$ 안정 극대 원환면 $\mathbf T$, Deligne–Lusztig 지표 $R_{\mathbf T}^\theta$ 는 Deligne–Lusztig 이론 문서의 것을 쓴다. $G^F$ 의 원소 $u$ 의 위수가 $q$ 의 소인수 $p$ 의 거듭제곱이면 $u$ 를 **멱단 원소(unipotent element)** 라 한다. 멱단 원소 $u$ 에 대해 다음 함수를 $\mathbf T$ 의 **Green 함수** 라 한다[^1].

$$
Q_{\mathbf T}(u)=R_{\mathbf T}^\theta(u)
$$

우변이 $\theta$ 에 의존하지 않는다는 것이 아래 성질 절의 첫 정리이고, 그래서 $\theta=1$ 로 두고 정의해도 같다. 직관 절에서 $Q_{\mathbf T_1}(1)=4$, $Q_{\mathbf T_1}(u)=1$, $Q_{\mathbf T_2}(1)=-2$, $Q_{\mathbf T_2}(u)=1$ 이다.

## Green 다항식

$\mathrm{GL}(n,\mathbb F_q)$ 의 멱단 원소의 켤레류는 Jordan 블록의 크기를 늘어놓은 $n$ 의 분할 $\lambda$ 로 적히고, $F$ 안정 극대 원환면의 켤레류는 $S_n$ 의 순환형인 분할 $\rho$ 로 적힌다. 형 $\lambda$ 의 멱단 원소 $u_\lambda$ 와 형 $\rho$ 의 원환면 $\mathbf T_\rho$ 에 대해 다음 값을 **Green 다항식(Green polynomial)** 이라 한다.

$$
Q^\lambda_\rho(q)=Q_{\mathbf T_\rho}(u_\lambda)
$$

직관 절은 $n=2$ 이고, 항등원이 $\lambda=(1,1)$, 개요의 $u$ 가 $\lambda=(2)$, $\mathbf T_1$ 이 $\rho=(1,1)$, $\mathbf T_2$ 가 $\rho=(2)$ 다.

# 성질

## 지표에 의존하지 않음

$Q_{\mathbf T}(u)$ 는 $\theta$ 에 의존하지 않는 정수다[^1]. 증명은 Deligne–Lusztig 다양체 $Y=Y_{\mathbf U}$ 의 Lefschetz 수에서 시작한다. $Y$ 에 $\mathbf T^F$ 가 오른쪽에서 자유롭게 작용하므로 다음 등식이 성립한다.

$$
R_{\mathbf T}^\theta(u)=\frac{1}{\vert\mathbf T^F\vert}\sum\theta(t)^{-1}\thinspace\mathcal L\bigl((u,t),Y\bigr)
$$

합은 $t\in\mathbf T^F$ 에 걸치고, $\mathcal L$ 은 Lefschetz 수다. $t\ne 1$ 이면 $(u,t)$ 의 위수가 $p$ 와 서로소인 부분은 $(1,t)$ 이고, [Lefschetz 고정점 정리](lefschetz-fixed-point.md)의 유한체 판본으로 $\mathcal L((u,t),Y)=\mathcal L(u,Y^{(1,t)})$ 이다. $Y^{(1,t)}$ 는 자유 작용의 고정점이라 공집합이므로 $t=1$ 의 항만 남는다.

그래서 $Q_{\mathbf T}(u)=\mathcal L(u,Y)/\vert\mathbf T^F\vert$ 이고, 이것은 $u$ 의 몫 다양체 $X=Y/\mathbf T^F$ 위의 Lefschetz 수다. 직관 절의 직선 $4$ 개와 곡선 $X$ 가 이 몫이다.

## 지표 공식

$g\in G^F$ 의 Jordan 분해를 $g=su$ 라 하자. $s$ 는 위수가 $p$ 와 서로소이고 $u$ 는 멱단이며 둘은 교환한다. $C^\circ(s)$ 는 $s$ 의 중심화군의 단위원 성분이다. Deligne 와 Lusztig 는 다음 등식을 보였다[^1].

$$
R_{\mathbf T}^\theta(g)=\frac{1}{\vert C^\circ(s)^F\vert}\sum Q_{x\mathbf Tx^{-1}}^{C^\circ(s)}(u)\thinspace\theta(x^{-1}sx)
$$

합은 $x^{-1}sx\in\mathbf T$ 인 $x\in G^F$ 에 걸친다. $Q^{C^\circ(s)}$ 는 더 작은 환원군 $C^\circ(s)$ 의 Green 함수다. 그래서 Deligne–Lusztig 지표의 값은 작은 군들의 Green 함수와 $\theta$ 의 값으로 정해진다. $s=1$ 이면 우변은 $Q_{\mathbf T}(u)$ 이고, $u=1$ 이면 $Q_{x\mathbf Tx^{-1}}^{C^\circ(s)}(1)$ 은 Deligne–Lusztig 이론의 차원 공식으로 주어진다.

## 직교 관계

두 $F$ 안정 극대 원환면 $\mathbf T,\mathbf T'$ 에 대해 $x\mathbf Tx^{-1}=\mathbf T'$ 인 $x\in G^F$ 전체를 $N(\mathbf T,\mathbf T')^F$ 라 하면 다음 등식이 성립한다[^1].

$$
\frac{1}{\vert G^F\vert}\sum Q_{\mathbf T}(u)\thinspace Q_{\mathbf T'}(u)=\frac{\vert N(\mathbf T,\mathbf T')^F\vert}{\vert\mathbf T^F\vert\thinspace\vert\mathbf T'^F\vert}
$$

합은 $G^F$ 의 멱단 원소 전체에 걸친다. $\mathrm{GL}(2,\mathbb F_q)$ 의 멱단 원소는 항등원과 $q^2-1$ 개의 비자명한 멱단 원소다. $\mathbf T_1$ 과 $\mathbf T_2$ 의 쌍에서는 좌변의 합이 다음 값이라, 두 원환면이 켤레가 아니라는 것과 맞는다.

$$
(q+1)(1-q)+(q^2-1)\cdot 1=0
$$

$\mathbf T_1$ 끼리는 합이 다음 값이고, $\vert G^F\vert=q(q-1)^2(q+1)$ 로 나누면 우변 $2(q-1)^2/(q-1)^4$ 과 같다.

$$
(q+1)^2+(q^2-1)\cdot 1=2q(q+1)
$$

## Hall–Littlewood 다항식으로 쓴 Green 공식

$\mathrm{GL}(n,\mathbb F_q)$ 에서 거듭제곱합 대칭함수 $p_\rho$ 를 [Hall–Littlewood 다항식](hall-littlewood-polynomials.md) $P_\lambda(x;t)$ 로 전개하면, $t=q^{-1}$ 을 넣은 계수가 다음 식으로 Green 다항식을 준다[^2][^3].

$$
p_\rho(x)=\sum q^{-n(\lambda)}Q^\lambda_\rho(q)\thinspace P_\lambda(x;q^{-1})
$$

합은 $n$ 의 분할 $\lambda$ 에 걸친다. $n(\lambda)$ 는 $(i-1)\lambda_i$ 를 모든 $i$ 에 대해 더한 값이다. $n=2$ 에서 $P_{(2)}=m_{(2)}+(1-t)m_{(1,1)}$, $P_{(1,1)}=m_{(1,1)}$ 이므로 다음 두 전개가 나온다.

$$
\begin{gathered}
p_{(1,1)}=P_{(2)}+(1+t)P_{(1,1)}\cr
p_{(2)}=P_{(2)}-(1-t)P_{(1,1)}
\end{gathered}
$$

$t=q^{-1}$ 을 넣고 $n(1,1)=1$ 을 쓰면 $Q_{(1,1)}^{(1,1)}=q+1$, $Q_{(2)}^{(1,1)}=1-q$ 이고, $\lambda=(2)$ 의 두 값은 모두 $1$ 이다. $q=3$ 에서 직관 절의 값 $4,-2,1,1$ 이 된다.

## Kostka–Foulkes 다항식으로 쓴 꼴

$\chi_\rho^\mu$ 를 대칭군의 기약 지표 $\chi^\mu$ 가 순환형 $\rho$ 위에서 갖는 값, $K_{\mu\lambda}(t)$ 를 Kostka–Foulkes 다항식이라 하자. 다음 두 전개가 성립한다.

$$
\begin{gathered}
p_\rho=\sum\chi_\rho^\mu s_\mu\cr
s_\mu=\sum K_{\mu\lambda}(t)P_\lambda(x;t)
\end{gathered}
$$

첫 합은 $\mu$ 에, 둘째 합은 $\lambda$ 에 걸친다. 둘을 합치면 다음 식을 얻고, 합은 $\mu$ 에 걸친다.

$$
Q^\lambda_\rho(q)=\sum\chi^\mu_\rho\thinspace q^{n(\lambda)}K_{\mu\lambda}(q^{-1})
$$

$q^{n(\lambda)}K_{\mu\lambda}(q^{-1})$ 은 계수가 음이 아닌 정수인 다항식이므로, Green 다항식은 대칭군의 지표값을 그런 다항식으로 가중한 합이다. 멱단 원소가 정칙, 곧 $\lambda=(n)$ 이면 $K_{\mu(n)}(t)$ 가 $\mu=(n)$ 에서만 $1$ 이고 나머지는 $0$ 이므로 모든 $\rho$ 에서 $\lambda=(n)$ 의 Green 다항식이 $1$ 이다.

# 활용

- [멱단 지표](unipotent-characters.md)의 값. $\mathrm{GL}(n,\mathbb F_q)$ 의 멱단 지표는 $R_{\mathbf T_\rho}^1$ 들을 대칭군의 지표값으로 묶은 것이므로, 멱단 원소 위의 값이 Green 다항식의 일차결합으로 계산된다.
- 유한 일반선형군의 지표표. Green 은 1955 년에 $\mathrm{GL}(n,\mathbb F_q)$ 의 모든 기약 지표를 이 다항식과 지표 공식의 꼴로 계산했다[^2].
- [Springer 대응](springer-correspondence.md). 표수가 좋은 경우 $Q_{\mathbf T_w}(u)$ 는 멱단 원소 $u$ 의 Springer 섬유의 코호몰로지에 [Weyl 군](weyl-groups.md)의 원소 $w$ 가 작용하는 대각합을 차수별로 $q$ 의 거듭제곱으로 가중한 합과 같다[^4].

[^1]: P. Deligne and G. Lusztig, "Representations of reductive groups over finite fields", *Annals of Mathematics* 103 (1976), 103–161.

[^2]: J. A. Green, "The characters of the finite general linear groups", *Transactions of the American Mathematical Society* 80 (1955), 402–447.

[^3]: I. G. Macdonald, *Symmetric Functions and Hall Polynomials*, 2nd ed., Oxford University Press, 1995, 3장 7절.

[^4]: T. A. Springer, "Trigonometric sums, Green functions of finite groups and representations of Weyl groups", *Inventiones Mathematicae* 36 (1976), 173–207.

# 연관 문서

## 선수지식

- [Deligne–Lusztig 이론](deligne-lusztig-theory.md)
- [Hall–Littlewood 다항식](hall-littlewood-polynomials.md)

## 더 알아보기

아직 연결한 문서가 없다.

#group_theory #combinatorics #algebra
