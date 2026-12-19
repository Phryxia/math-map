# 멱단 지표

# 개요

**멱단 지표(unipotent character)** 는 유한 Lie 형 군의 기약 지표 가운데 자명한 지표에서 만든 Deligne–Lusztig 지표들의 성분으로 나타나는 것이다. $\mathrm{GL}(2,\mathbb F_3)$ 의 기약표현 $8$ 개는 차원이 $1,1,3,3,4,2,2,2$ 이고, 이 목록은 $q=3$ 을 다른 소수 거듭제곱으로 바꾸면 길이와 차원이 모두 달라진다. 멱단 지표는 $q$ 를 바꿔도 개수가 같고 차원이 $q$ 의 다항식인 기약 지표의 묶음이고, 나머지 기약 지표는 Lusztig 의 Jordan 분해(Jordan decomposition)로 더 작은 군의 멱단 지표에서 얻는다.

# 직관

[Deligne–Lusztig 이론](deligne-lusztig-theory.md)의 $\mathrm{GL}(2,\mathbb F_q)$ 에서 원환면은 $\mathbf T_1$ 과 $\mathbf T_2$ 둘이고, 지표 $\theta$ 마다 $R_{\mathbf T}^\theta$ 가 있다. $\theta$ 가 자명하면 다음 등식이 성립한다.

$$
\begin{gathered}
R_{\mathbf T_1}^1=1+\mathrm{St}\cr
R_{\mathbf T_2}^1=1-\mathrm{St}
\end{gathered}
$$

$\mathrm{St}$ 는 차원이 $q$ 인 [Steinberg 지표](steinberg-representation.md)다. 두 가상 지표에 나타나는 기약 지표는 $1$ 과 $\mathrm{St}$ 둘이고, 이 둘이 $\mathrm{GL}(2,\mathbb F_q)$ 의 멱단 지표다. 차원 $1$ 과 $q$ 는 $q$ 의 다항식이다.

$q=3$ 에서 나머지 여섯 지표는 $\theta$ 가 자명하지 않은 $R_{\mathbf T}^\theta$ 에서 나온다. $\theta$ 가 $\mathbb F_3^\times$ 의 지표 $\alpha$ 를 $\det$ 로 당긴 꼴이면 성분은 $\alpha\circ\det$ 와 $\mathrm{St}\cdot(\alpha\circ\det)$ 이고, 멱단 지표 $1,\mathrm{St}$ 에 차원 $1$ 인 지표를 곱한 것이다. 차원 $4$ 와 $2$ 인 지표는 각각 $\mathbf T_1$ 과 $\mathbf T_2$ 의 일반 위치 지표에서 나온다. 군의 위수 $48$ 에서 $3$ 의 거듭제곱을 떼어 낸 부분은 $16$ 이고, 두 차원은 이 $16$ 을 원환면의 위수 $4$ 와 $8$ 로 나눈 값이다.

그래서 기약 지표는 "어느 원환면과 어느 지표에서 왔는가" 와 "그 안에서 몇 번째 멱단 지표인가" 의 두 자료로 적힌다. Jordan 분해는 이 두 자료를 쌍대군의 반단순 원소와 그 중심화군의 멱단 지표로 정리한 것이다.

# 정의

## 멱단 지표

$\mathbf G$ 는 연결 환원적 대수군, $F$ 는 Frobenius 사상, $G^F$ 는 유한 Lie 형 군이다. 기약 지표 $\chi$ 가 어떤 $F$ 안정 극대 원환면 $\mathbf T$ 에 대해 $\langle\chi,R_{\mathbf T}^1\rangle\ne 0$ 을 만족하면 $\chi$ 를 **멱단 지표** 라 한다. 멱단 지표 전체를 $\mathcal E(G^F,1)$ 로 쓴다.

직관 절의 $\mathrm{GL}(2,\mathbb F_q)$ 에서 $\mathcal E(G^F,1)=\lbrace 1,\mathrm{St}\rbrace$ 이다.

## Lusztig 계열

$\mathbf G^\ast$ 는 $\mathbf G$ 의 쌍대군(dual group)이다. $F$ 안정 극대 원환면과 그 지표의 쌍 $(\mathbf T,\theta)$ 의 $G^F$ 켤레류는 $\mathbf G^\ast$ 의 $F$ 안정 극대 원환면과 그 안의 반단순 원소 $s$ 의 쌍 $(\mathbf T^\ast,s)$ 의 켤레류와 일대일로 대응한다. $\mathrm{GL}(n)$ 의 쌍대군은 $\mathrm{GL}(n)$ 자신이다.

$s$ 가 $\mathbf G^{\ast F}$ 의 반단순 원소일 때, $s$ 에 대응하는 어떤 $(\mathbf T,\theta)$ 에 대해 $\langle\chi,R_{\mathbf T}^\theta\rangle\ne 0$ 인 기약 지표 $\chi$ 전체를 **Lusztig 계열(Lusztig series)** $\mathcal E(G^F,s)$ 라 한다. $s=1$ 이면 멱단 지표의 집합이다.

$\mathrm{GL}(2,\mathbb F_3)$ 에서 $s$ 가 스칼라 행렬 $\pm I$ 이면 계열은 $\lbrace\alpha\circ\det,\mathrm{St}\cdot(\alpha\circ\det)\rbrace$ 이다. $s$ 의 고윳값이 $1,-1$ 이면 계열은 차원 $4$ 인 지표 하나이고, $s$ 의 고윳값이 $\mathbb F_9\setminus\mathbb F_3$ 에 있으면 차원 $2$ 인 지표 하나다.

# 성질

## 계열로 나누기

$G^F$ 의 기약 지표는 각각 정확히 하나의 Lusztig 계열에 속한다[^1]. 계열의 첨자는 $\mathbf G^{\ast F}$ 의 반단순 켤레류다. $\mathrm{GL}(2,\mathbb F_3)$ 에서 반단순 켤레류는 스칼라 $2$ 개, 고윳값 $1,-1$ 인 것 $1$ 개, 고윳값이 $\mathbb F_9$ 에만 있는 것 $3$ 개로 $6$ 개다. 계열의 크기는 $2,2,1,1,1,1$ 이고 합이 $8$ 이다.

## Jordan 분해

$s$ 의 중심화군 $C_{\mathbf G^\ast}(s)$ 가 연결이면 $\mathcal E(G^F,s)$ 와 $\mathcal E(C_{\mathbf G^\ast}(s)^F,1)$ 사이에 전단사 $\chi\leftrightarrow\psi$ 가 있고 차원은 다음 등식을 만족한다[^1].

$$
\chi(1)=\frac{{\vert\mathbf G^{\ast F}\vert}_{p'}}{{\vert C_{\mathbf G^\ast}(s)^F\vert}_{p'}}\thinspace\psi(1)
$$

아래첨자 $p'$ 는 위수에서 $p$ 의 거듭제곱을 떼어 낸 부분이다. 이것을 Lusztig 의 Jordan 분해라 한다. 행렬을 반단순 부분과 멱단 부분으로 가르는 Jordan 분해와 같은 꼴이라서 이 이름을 쓴다.

$\mathrm{GL}(2,\mathbb F_3)$ 에서 고윳값이 $\mathbb F_9$ 에만 있는 $s$ 의 중심화군은 $\mathbb F_9^\times$ 이고 멱단 지표는 자명한 것 하나다. 공식은 $\chi(1)=16/8=2$ 를 준다. $\mathrm{GL}(n)$ 에서는 중심화군이 $\mathrm{GL}(m,\mathbb F_{q^d})$ 들의 곱이라서 언제나 연결이다.

## GLₙ 의 멱단 지표

$\mathrm{GL}(n,\mathbb F_q)$ 의 멱단 지표는 $n$ 의 [분할](partitions.md) $\lambda$ 와 일대일로 대응하고, $q$ 에 무관하게 그 개수는 $p(n)$ 이다[^2]. $\mathbf T_w$ 를 [대칭군](symmetric-groups.md)의 원소 $w$ 의 순환 꼴에 대응하는 원환면, $\chi^\lambda$ 를 대칭군의 기약 지표라 하면 다음 등식이 성립한다.

$$
\chi_\lambda=\frac{1}{n!}\sum\chi^\lambda(w)\thinspace R_{\mathbf T_w}^1
$$

합은 $S_n$ 의 모든 원소 $w$ 에 걸친다. $\lambda=(n)$ 이면 $\chi^\lambda$ 가 자명한 지표이고 $\chi_\lambda=1$ 이다. $\lambda=(1^n)$ 이면 $\chi^\lambda$ 가 부호 지표이고 $\chi_\lambda=\mathrm{St}$ 이다.

## 차원 공식

$n(\lambda)=0\cdot\lambda_1+1\cdot\lambda_2+2\cdot\lambda_3+\cdots$ 로 두면 다음 등식이 성립한다[^2].

$$
\chi_\lambda(1)=q^{n(\lambda)}\thinspace\frac{\prod(q^i-1)}{\prod(q^h-1)}
$$

분자의 곱은 $i=1,\dots,n$ 에 걸치고, 분모의 곱은 $\lambda$ 의 Young 도형의 각 칸에 걸치며 $h$ 는 그 칸의 갈고리 길이다.

$q\to 1$ 로 보내면 우변은 $n!$ 을 갈고리 길이 전체의 곱으로 나눈 값이 되고, 이것은 [갈고리 길이 공식](hook-length-formula.md)이 주는 $\chi^\lambda(1)$ 이다. $\mathrm{GL}(3,\mathbb F_q)$ 에서 $\lambda=(2,1)$ 이면 $n(\lambda)=1$, 갈고리 길이가 $3,1,1$ 이라 차원이 $q(q+1)$ 이다.

## 주계열과 Hecke 대수

$\mathrm{GL}(n,\mathbb F_q)$ 의 멱단 지표는 모두 $\mathop{\mathrm{Ind}}\nolimits_{B^F}^{G^F}1$ 의 성분이고, 그 중복도는 $\chi^\lambda(1)$ 이다. $\mathop{\mathrm{Ind}}\nolimits_{B^F}^{G^F}1$ 의 자기준동형 대수는 [Iwahori–Hecke 대수](iwahori-hecke-algebras.md) $\mathcal H(S_n,q)$ 이고, 멱단 지표와 이 대수의 기약표현이 대응한다. 다른 유형의 군에서는 이 유도 표현에 들지 않는 멱단 지표가 있고, $F$ 안정 Borel 부분군에 들지 않는 원환면의 Deligne–Lusztig 지표가 그것을 준다[^3].

# 활용

- 유한 Lie 형 군의 지표표. Jordan 분해로 기약 지표의 차원과 개수를 중심화군의 멱단 지표의 자료로 계산한다. 멱단 지표의 차원 다항식은 유형마다 표로 정리되어 있다.
- 유한 단순군의 표현. [유한 단순군 분류](finite-simple-groups.md)의 Lie 형 군에서 차원이 가장 작은 비자명 표현과 그 표현의 개수를 멱단 지표의 차원 다항식에서 읽는다.

[^1]: G. Lusztig, *Characters of Reductive Groups over a Finite Field*, Annals of Mathematics Studies 107, Princeton University Press, 1984.

[^2]: G. Lusztig, B. Srinivasan, "The characters of the finite unitary groups", *Journal of Algebra* 49 (1977), 167–171. 차원 공식은 J. A. Green, "The characters of the finite general linear groups", *Transactions of the American Mathematical Society* 80 (1955), 402–447.

[^3]: R. W. Carter, *Finite Groups of Lie Type: Conjugacy Classes and Complex Characters*, Wiley, 1985, 12–13장.

# 연관 문서

## 선수지식

- [Deligne–Lusztig 이론](deligne-lusztig-theory.md)

## 더 알아보기

아직 연결한 문서가 없다.

#group_theory #algebra #combinatorics
