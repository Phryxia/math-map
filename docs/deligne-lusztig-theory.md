# Deligne–Lusztig 이론

# 개요

**Deligne–Lusztig 이론(Deligne–Lusztig theory)** 은 유한체 위의 행렬군 같은 유한 Lie 형 군(finite group of Lie type)의 기약표현을 대수다양체의 코호몰로지로 만드는 방법이다. 성분이 $\mathbb F_3$ 의 원소인 가역 $2\times 2$ 행렬의 군 $\mathrm{GL}(2,\mathbb F_3)$ 은 원소가 $48$ 개이고 기약표현이 $8$ 개다. 상삼각행렬의 부분군에서 표현을 유도하면 그 가운데 $5$ 개가 나오고, 차원이 $2$ 인 나머지 $3$ 개는 나오지 않는다.

이 $3$ 개는 상삼각행렬로 놓이지 않는 부분군에서 온다. Deligne–Lusztig 이론은 유도에 쓰던 유한 집합을 $\mathbb F_3$ 의 대수적 닫힘 위의 곡선으로 바꾸고, 그 곡선의 [에탈 코호몰로지](etale-cohomology.md)에서 남은 표현을 얻는다.

# 직관

$G=\mathrm{GL}(2,\mathbb F_3)$ 의 기약표현을 구한다. 첫 열은 영벡터가 아닌 $8$ 가지, 둘째 열은 첫 열의 배수가 아닌 $6$ 가지이므로 $G$ 의 원소는 $48$ 개다. [켤레류](conjugacy-classes.md)가 $8$ 개이므로 [지표표](character-table.md)는 $8\times 8$ 이고 기약표현도 $8$ 개다.

상삼각행렬 전체의 부분군 $B$ 는 원소가 $12$ 개다. 대각 성분 $(a,d)$ 를 뽑는 사상은 $B$ 에서 $\mathbb F_3^\times\times\mathbb F_3^\times$ 로 가는 준동형이므로, $\mathbb F_3^\times$ 의 지표 $\theta_1,\theta_2$ 를 골라 $\theta_1(a)\theta_2(d)$ 를 $B$ 의 지표로 쓸 수 있다. 이것을 $G$ 로 [유도](induced-representations.md)하면 차원이 $[G:B]=4$ 인 표현이 나온다. $\mathbb F_3^\times=\lbrace 1,-1\rbrace$ 의 지표는 둘이다.

- $\theta_1\ne\theta_2$ 이면 유도한 표현은 기약이고, 두 순서쌍이 같은 표현을 주므로 차원 $4$ 인 표현이 하나 나온다.
- $\theta_1=\theta_2=\alpha$ 이면 유도한 표현이 차원 $1$ 인 $\alpha\circ\det$ 와 차원 $3$ 인 표현으로 갈라진다. $\alpha$ 가 둘이므로 차원 $1$ 이 둘, 차원 $3$ 이 둘 나온다.

다섯 표현의 차원을 제곱해 더하면 다음 값이다.

$$
1^2+1^2+3^2+3^2+4^2=36
$$

기약표현 차원의 제곱의 합은 $48$ 이므로 나머지 세 표현의 제곱의 합은 $12$ 이고, 셋 다 차원이 $2$ 다.

$\mathbb F_9$ 는 $\mathbb F_3$ 위의 $2$ 차원 벡터공간이고, $x\in\mathbb F_9^\times$ 를 곱하는 사상은 가역 선형사상이다. 그래서 $\mathbb F_9^\times$ 는 원소가 $8$ 개인 순환 부분군 $T$ 로 $G$ 안에 들어 있다. $x\notin\mathbb F_3$ 이면 곱하기 $x$ 의 고윳값은 $x$ 와 $x^3$ 이고 둘 다 $\mathbb F_3$ 에 없으므로, $T$ 는 $\mathbb F_3$ 위의 어느 기저에서도 상삼각이 아니다. 그래서 $T$ 에서 $B$ 를 거치는 유도는 쓸 수 없다.

$\mathbb F_9$ 위에서는 $T$ 의 공통 고유벡터가 있다. 성분을 세제곱하는 사상 $F$ 는 한 고유직선을 다른 고유직선으로 보낸다. $B$ 에서 시작한 유도는 $F$ 가 고정하는 직선 $4$ 개 위의 함수로 만든 표현이었다. Deligne–Lusztig 이론은 $F$ 가 고정하지 않는 직선 전체를 쓴다.

$\mathbb F_3$ 의 대수적 닫힘 위의 직선 가운데 $F$ 가 고정하지 않는 것들은 사영직선에서 $4$ 점을 뺀 곡선을 이루고, $G$ 가 그 위에 작용한다. 이 곡선을 $T$ 도 작용하도록 덮은 곡선의 코호몰로지를 $T$ 의 지표마다 가르면 차원 $2$ 인 표현 셋이 나온다.

# 정의

## 유한 Lie 형 군

$\mathbf G$ 는 $\overline{\mathbb F_q}$ 위의 연결 환원적 [대수군](algebraic-groups.md)(connected reductive group)이고, $F:\mathbf G\to\mathbf G$ 는 Frobenius 사상(Frobenius map)이다. **유한 Lie 형 군** 은 고정점 군 $G^F=\lbrace g\in\mathbf G:F(g)=g\rbrace$ 이다.

$\mathbf G=\mathrm{GL}(n,\overline{\mathbb F_q})$ 이고 $F$ 가 성분마다 $q$ 제곱을 하는 사상이면 $G^F=\mathrm{GL}(n,\mathbb F_q)$ 이다. [Chevalley 군](chevalley-groups.md)도 이렇게 얻는다.

## 극대 원환면과 Borel 부분군

$\mathrm{GL}(n)$ 에서 **극대 원환면(maximal torus)** 은 대각행렬 전체의 부분군과 켤레인 부분군이고, **Borel 부분군(Borel subgroup)** 은 상삼각행렬 전체와 켤레인 부분군이다. Borel 부분군 $\mathbf B$ 의 **멱단 근기(unipotent radical)** $\mathbf U$ 는 대각 성분이 전부 $1$ 인 상삼각행렬 전체와 켤레인 부분군이다. 극대 원환면 $\mathbf T$ 가 $F(\mathbf T)=\mathbf T$ 를 만족하면 **$F$ 안정(F-stable)** 이라 한다.

직관 절에서 $\mathbf T_1$ 이 대각행렬 전체이면 $\mathbf T_1^F=(\mathbb F_3^\times)^2$ 이고 $\mathbf T_1$ 은 $F$ 안정인 $\mathbf B$ 에 들어 있다. $\mathbf T_2$ 가 $\mathbb F_9^\times$ 의 곱셈이 고유벡터 기저에서 대각이 되는 원환면이면 $\mathbf T_2^F=\mathbb F_9^\times$ 이고, $\mathbf T_2$ 를 포함하는 Borel 부분군은 $F$ 안정이 아니다.

## Deligne–Lusztig 다양체

$\mathbf T$ 는 $F$ 안정 극대 원환면, $\mathbf B$ 는 $\mathbf T$ 를 포함하는 Borel 부분군, $\mathbf U$ 는 그 멱단 근기다. **Deligne–Lusztig 다양체(Deligne–Lusztig variety)** 는 다음 대수다양체다.

$$
Y_{\mathbf U}=\lbrace g\in\mathbf G:g^{-1}F(g)\in\mathbf U\rbrace
$$

$x\in G^F$ 는 $g\mapsto xg$ 로, $t\in\mathbf T^F$ 는 $g\mapsto gt$ 로 $Y_{\mathbf U}$ 에 작용한다. $t$ 가 $\mathbf U$ 를 정규화하므로 $(gt)^{-1}F(gt)=t^{-1}g^{-1}F(g)t\in\mathbf U$ 이다.

직관 절의 $\mathbf T_2$ 에서 $\mathbf B$ 가 고정하는 직선을 $\ell_0$ 이라 하면, $g\mapsto g\ell_0$ 의 상은 $F$ 가 고정하지 않는 직선 전체, 곧 사영직선에서 $\mathbb F_3$ 점 $4$ 개를 뺀 곡선이다.

## 가상 지표

$\theta$ 는 $\mathbf T^F$ 의 지표다. $\ell$ 은 $q$ 와 서로소인 소수이고, $H^i_c(Y_{\mathbf U})$ 는 $\overline{\mathbb Q_\ell}$ 계수 콤팩트 받침 $\ell$ 진 코호몰로지다. 두 작용이 교환하므로 $H^i_c(Y_{\mathbf U})$ 에서 $\mathbf T^F$ 가 $\theta$ 로 작용하는 성분은 $G^F$ 의 표현이다. 이 성분을 ${H^i_c(Y_{\mathbf U})}_\theta$ 로 쓰면 **Deligne–Lusztig 지표(Deligne–Lusztig character)** 는 다음 가상 지표(virtual character)다.

$$
R_{\mathbf T}^\theta(g)=\sum(-1)^i\thinspace\mathrm{tr}\bigl(g\mid {H^i_c(Y_{\mathbf U})}_\theta\bigr)
$$

합은 모든 $i\ge0$ 에 걸친다. 가상 지표는 기약 지표들의 정수 계수 합이고 계수가 음수일 수 있다. $\mathbf T_2$ 와 $\theta\ne\theta^3$ 인 $\theta$ 에서는 $H^1_c$ 만 $\theta$ 성분을 가지므로 $-R_{\mathbf T_2}^\theta$ 가 직관 절의 차원 $2$ 인 표현이다.

# 성질

## B 의 선택과 무관함

$R_{\mathbf T}^\theta$ 는 $\mathbf T$ 를 포함하는 Borel 부분군 $\mathbf B$ 의 선택에 의존하지 않는다[^1]. 그래서 $\mathbf T$ 와 $\theta$ 만으로 적는다.

## 분열 원환면과 유도

$\mathbf T$ 가 $F$ 안정인 Borel 부분군 $\mathbf B$ 에 들어 있으면 다음 등식이 성립한다.

$$
R_{\mathbf T}^\theta=\mathop{\mathrm{Ind}}\nolimits_{\mathbf B^F}^{G^F}\theta
$$

증명은 [Lang–Steinberg 정리](lang-steinberg-theorem.md)를 $\mathbf U$ 에 쓰는 데서 시작한다. 그러면 $Y_{\mathbf U}=G^F\mathbf U$ 이다. $Y_{\mathbf U}$ 는 $\mathbf U$ 와 동형인 조각이 $G^F/\mathbf U^F$ 의 원소마다 하나씩 있는 합집합이고, 조각마다 콤팩트 받침 코호몰로지가 차수 $2\dim\mathbf U$ 에만 한 차원 있다. 그래서 $R_{\mathbf T}^\theta$ 는 $G^F/\mathbf U^F$ 위의 함수 가운데 $\mathbf T^F$ 가 $\theta$ 로 작용하는 것의 공간이고, 이것이 유도 표현이다. 직관 절의 차원 $4$ 인 표현이 이 경우다.

## 차원

$\mathbf T$ 가 $F$ 안정이면 $\mathbf T$ 안에서 $\mathbb F_q$ 위에 대각화되는 가장 큰 부분 원환면의 차원을 $\mathbf T$ 의 $\mathbb F_q$ 계수(rank) $r(\mathbf T)$ 라 하고, $\varepsilon_{\mathbf T}=(-1)^{r(\mathbf T)}$ 로 둔다. $\varepsilon_{\mathbf G}$ 는 $\mathbf G$ 의 $\mathbb F_q$ 계수로 같게 정한다. $N$ 에서 $q$ 의 소인수 $p$ 를 전부 뺀 값을 $N_{p'}$ 으로 쓰면 다음 등식이 성립한다[^1].

$$
R_{\mathbf T}^\theta(1)=\varepsilon_{\mathbf G}\varepsilon_{\mathbf T}\thinspace\frac{{\vert G^F\vert}_{p'}}{\vert\mathbf T^F\vert}
$$

$\mathrm{GL}(2,\mathbb F_3)$ 에서 $\vert G^F\vert=48$ 의 $3'$ 부분은 $16$ 이다. $\mathbf T_1$ 은 계수가 $2$ 라서 $16/4=4$ 이고, $\mathbf T_2$ 는 계수가 $1$ 이라서 $-16/8=-2$ 이다.

## 내적과 기약성

$W(\mathbf T)^F=N_{G^F}(\mathbf T)/\mathbf T^F$ 는 켤레로 $\mathbf T^F$ 의 지표에 작용한다. 같은 $\mathbf T$ 의 두 지표는 다음 등식을 만족한다[^1].

$$
\langle R_{\mathbf T}^\theta,R_{\mathbf T}^{\theta'}\rangle=\vert\lbrace w\in W(\mathbf T)^F:w\cdot\theta'=\theta\rbrace\vert
$$

$W(\mathbf T)^F$ 의 항등원 밖의 원소가 $\theta$ 를 고정하지 않으면 $\theta$ 를 **일반 위치(general position)** 에 있다고 한다. 이때 내적이 $1$ 이므로 $\varepsilon_{\mathbf G}\varepsilon_{\mathbf T}R_{\mathbf T}^\theta$ 는 기약 지표다.

$\mathbf T_2$ 에서 $W(\mathbf T_2)^F$ 는 위수가 $2$ 이고 $\mathbb F_9^\times$ 에 $x\mapsto x^3$ 으로 작용한다. 그래서 일반 위치는 $\theta\ne\theta^3$ 이다. $\mathbb F_9^\times$ 의 지표 $8$ 개 가운데 $\theta^3=\theta$ 인 것은 $2$ 개이고, 남은 $6$ 개가 $\theta$ 와 $\theta^3$ 의 쌍 $3$ 개로 묶여 직관 절의 표현 셋이 된다.

서로 $G^F$ 켤레가 아닌 두 쌍 $(\mathbf T,\theta)$ 와 $(\mathbf T',\theta')$ 의 지표는 직교한다.

## 모든 기약표현이 나타남

$G^F$ 의 기약 지표는 모두 적어도 하나의 $R_{\mathbf T}^\theta$ 의 성분이다[^1]. 증명은 정칙 표현의 지표를 $R_{\mathbf T}^\theta$ 들의 유리 계수 합으로 적는 것이다.

## 원환면의 분류

$F$ 안정 극대 원환면의 $G^F$ 켤레류는 [Weyl 군](weyl-groups.md) $W$ 의 $F$ 켤레류와 일대일로 대응한다. $\mathrm{GL}(n)$ 에서는 $F$ 가 $W=S_n$ 에 자명하게 작용하므로 켤레류가 $n$ 의 분할 $\lambda=(\lambda_1,\dots,\lambda_k)$ 로 적힌다. 분할 $\lambda$ 에 대응하는 원환면은 다음 동형을 만족한다.

$$
\mathbf T_\lambda^F\cong\mathbb F_{q^{\lambda_1}}^\times\times\dots\times\mathbb F_{q^{\lambda_k}}^\times
$$

$\mathrm{GL}(2)$ 에서 분할 $(1,1)$ 이 $\mathbf T_1$ 이고 $(2)$ 가 $\mathbf T_2$ 다.

## 멱단원 위의 값

$u\in G^F$ 가 멱단원이면 $R_{\mathbf T}^\theta(u)$ 는 $\theta$ 에 의존하지 않는다. 이 값 $Q_{\mathbf T}(u)$ 를 [Green 함수](green-functions-finite-groups.md)(Green function)라 한다[^1]. 그래서 $R_{\mathbf T}^\theta$ 의 값은 $\mathbf T$ 마다의 Green 함수와 $\theta$ 의 값으로 적힌다.

# 활용

- [멱단 지표](unipotent-characters.md)의 분류. $R_{\mathbf T}^1$ 들의 성분인 기약 지표를 멱단 지표라 한다. $\mathrm{GL}(n,\mathbb F_q)$ 의 멱단 지표는 $n$ 의 분할과 일대일로 대응한다. Lusztig 은 모든 기약 지표를 쌍대군의 반단순 켤레류 $s$ 와 그 중심화군의 멱단 지표의 쌍으로 분류했다[^2].
- 유한 단순군의 지표표. [유한 단순군 분류](finite-simple-groups.md)의 Lie 형 군은 $F$ 를 뒤틀린 Frobenius 사상으로 바꾸어도 같은 구성을 쓴다. [뒤틀린 Chevalley 군](twisted-chevalley-groups.md)의 지표도 $R_{\mathbf T}^\theta$ 로 계산한다[^3].
- [Broué 추측](broue-conjecture.md)의 기하적 판본. 정의 표수가 아닌 표수의 가환 결손 블록에서 Deligne–Lusztig 다양체의 코호몰로지 복합체가 유도 동치를 준다는 추측이다.

[^1]: P. Deligne, G. Lusztig, "Representations of reductive groups over finite fields", *Annals of Mathematics* 103 (1976), 103–161.

[^2]: G. Lusztig, *Characters of Reductive Groups over a Finite Field*, Annals of Mathematics Studies 107, Princeton University Press, 1984.

[^3]: R. W. Carter, *Finite Groups of Lie Type: Conjugacy Classes and Complex Characters*, Wiley, 1985, 7장.

# 연관 문서

## 선수지식

- [Chevalley 군](chevalley-groups.md)
- [에탈 코호몰로지](etale-cohomology.md)
- [지표표](character-table.md)
- [Lang–Steinberg 정리](lang-steinberg-theorem.md)

## 더 알아보기

- [멱단 지표](unipotent-characters.md)
- [유한 Lie 형 군의 Green 함수](green-functions-finite-groups.md)
- [Drinfeld 곡선](drinfeld-curve.md)

#group_theory #algebra #algebraic_topology #number_theory
