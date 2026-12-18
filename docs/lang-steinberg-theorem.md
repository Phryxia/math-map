# Lang–Steinberg 정리

# 개요

**Lang–Steinberg 정리(Lang–Steinberg theorem)** 는 유한체의 대수적 닫힘 위의 연결 대수군에서 $g\mapsto g^{-1}F(g)$ 가 전사라는 정리다. 여기서 $F$ 는 성분을 $q$ 제곱하는 Frobenius 사상이다. 고윳값이 $a$ 와 $a^q$ 이고 $a\in\mathbb F_{q^2}\setminus\mathbb F_q$ 인 $2\times 2$ 행렬과 닮은 행렬 가운데 성분이 모두 $\mathbb F_q$ 에 있는 것이 있는지 묻는다. 이 정리는 그런 물음을 방정식 $g^{-1}F(g)=a$ 의 풀이로 바꾸고, 군이 연결이면 해가 언제나 있다고 답한다.

# 직관

$\mathbb F_q$ 의 대수적 닫힘 $\overline{\mathbb F_q}$ 의 곱셈군에서 $F(x)=x^q$ 로 두면 $x^{-1}F(x)=x^{q-1}$ 이다. $\overline{\mathbb F_q}$ 는 대수적으로 닫혀 있으므로 방정식 $x^{q-1}=a$ 는 모든 $a\ne 0$ 에 대해 해가 있다. 그래서 $x\mapsto x^{-1}F(x)$ 는 전사이고, 두 해의 비는 $x^{q-1}=1$ 의 해, 곧 $\mathbb F_q^\times$ 의 원소다.

덧셈군에서는 같은 사상이 $x\mapsto x^q-x$ 이고, 방정식 $x^q-x=a$ 도 모든 $a$ 에 대해 해가 있다. 두 해의 차는 $\mathbb F_q$ 의 원소다.

두 계산은 방정식의 해가 있다는 데만 기댄다. 군이 원소 두 개인 유한군 $\lbrace 1,-1\rbrace$ 이면 $F$ 가 두 원소를 고정하므로 $g^{-1}F(g)$ 는 늘 $1$ 이고, $-1$ 은 상에 들지 않는다. 그래서 정리는 연결인 군에서만 성립한다.

# 정의

$G$ 는 $\overline{\mathbb F_q}$ 위의 연결 [대수군](algebraic-groups.md)이고, $F:G\to G$ 는 $G$ 를 정의하는 다항식의 계수가 $\mathbb F_q$ 에 있을 때 좌표를 $q$ 제곱하는 Frobenius 사상(Frobenius map)이다. 고정점 군 $G^F$ 는 $G$ 의 $\mathbb F_q$ 점이다. $G=\mathrm{GL}(n)$ 이면 $G^F=\mathrm{GL}(n,\mathbb F_q)$ 이다.

**Lang 사상(Lang map)** 은 다음 사상이다.

$$
\mathcal L:G\to G,\thinspace\mathcal L(g)=g^{-1}F(g)
$$

**Lang–Steinberg 정리** 는 $\mathcal L$ 이 전사라는 진술이다. Lang 이 1956 년에 증명했고[^1], Steinberg 가 1968 년에 고정점이 유한 개인 전사 자기준동형 $F$ 전체로 넓혔다[^2].

직관 절의 곱셈군은 $G=\mathrm{GL}(1)$ 이고 $\mathcal L(x)=x^{q-1}$ 이다.

# 성질

## 전사성의 증명

$F$ 의 미분은 $0$ 이다. 좌표를 $q$ 제곱하는 사상의 미분이 $qx^{q-1}=0$ 이기 때문이다. 그래서 $a\in G$ 를 고정하고 $\mathcal L_a(g)=g^{-1}aF(g)$ 로 두면, $\mathcal L_a$ 의 미분은 모든 점에서 가역이고 $\mathcal L_a$ 의 상은 $G$ 의 조밀한 열린 부분집합을 포함한다[^3].

$G$ 가 연결이면 기약이므로 조밀한 열린 부분집합 둘은 만난다. $\mathcal L_1$ 과 $\mathcal L_a$ 의 상이 만나면 $g^{-1}F(g)=h^{-1}aF(h)$ 인 $g,h$ 가 있고, $x=gh^{-1}$ 으로 두면 $a=x^{-1}F(x)$ 다. 유한군 $\lbrace 1,-1\rbrace$ 은 기약이 아니라서 이 논증이 막힌다.

## 올의 모양

$\mathcal L(g)=\mathcal L(g')$ 이면 $g'g^{-1}=F(g'g^{-1})$ 이므로 $g'\in G^Fg$ 다. 그래서 $\mathcal L$ 의 올은 $G^F$ 의 오른쪽 잉여류 하나이고, $\mathcal L$ 은 $G^F$ 를 Galois 군으로 하는 덮개다. 직관 절의 곱셈군에서 $x^{q-1}=a$ 의 해는 한 해에 $\mathbb F_q^\times$ 의 원소를 곱한 $q-1$ 개다.

## 켤레류의 유리점

$G$ 의 [켤레류](conjugacy-classes.md) $C$ 가 $F(C)=C$ 를 만족하면 $C$ 는 $G^F$ 의 원소를 포함한다.

증명은 $c\in C$ 를 잡는 데서 시작한다. $F(c)\in C$ 이므로 $F(c)=aca^{-1}$ 인 $a$ 가 있다. $a^{-1}=g^{-1}F(g)$ 인 $g$ 를 잡아 $c'=gcg^{-1}$ 로 두면 $F(g)a=g$ 이므로 다음 등식이 나온다.

$$
F(c')=F(g)\thinspace aca^{-1}\thinspace F(g)^{-1}=gcg^{-1}=c'
$$

개요의 행렬은 $\mathrm{GL}(2)$ 에서 고윳값이 $a,a^q$ 인 대각화 가능한 행렬의 켤레류에 속한다. $F$ 는 고윳값 집합을 $\lbrace a^q,a^{q^2}\rbrace=\lbrace a^q,a\rbrace$ 로 보내므로 이 켤레류는 $F$ 안정이고, 정리에 따라 $\mathrm{GL}(2,\mathbb F_q)$ 의 원소를 포함한다. 실제로 다음 동반행렬(companion matrix)이 그 원소다.

$$
\begin{pmatrix}0&-a^{q+1}\cr 1&a+a^q\end{pmatrix}
$$

이 행렬의 성분은 $\mathbb F_q$ 에 있고 특성다항식은 $(x-a)(x-a^q)$ 이다.

## 유리 Borel 부분군과 원환면

$G$ 의 Borel 부분군 전체에 $F$ 가 작용하고, Borel 부분군은 모두 켤레다. 켤레류와 같은 논증으로 $F(B)=B$ 인 Borel 부분군 $B$ 가 있다. $B$ 안에도 $F$ 안정인 극대 원환면이 있다[^3].

$F$ 안정 극대 원환면의 $G^F$ 켤레류는 [Weyl 군](weyl-groups.md) $W$ 의 $F$ 켤레류와 일대일로 대응한다. $w,w'\in W$ 가 $F$ 켤레라는 것은 $w'=x^{-1}wF(x)$ 인 $x\in W$ 가 있다는 뜻이다. 대응은 $F$ 안정 원환면 $T$ 를 기준 원환면 $T_0$ 에 $g$ 로 옮겼을 때 $g^{-1}F(g)$ 가 정하는 $W$ 의 원소로 준다.

## 토서의 소멸

$G$ 가 $\mathbb F_q$ 위에 정의된 연결 대수군이면 [Galois 코호몰로지](galois-cohomology.md) $H^1(\mathbb F_q,G)$ 는 한 점이다. $H^1$ 의 원소는 $\overline{\mathbb F_q}$ 위에서 $G$ 와 같아지는 주 동차 공간이고, 그 공간의 유리점을 찾는 문제가 $\mathcal L(g)=a$ 를 푸는 문제다.

$G$ 가 연결이 아니면 성립하지 않는다. 유한군 $\mathbb Z/2$ 에서는 $H^1(\mathbb F_q,\mathbb Z/2)$ 가 원소 두 개이고, 자명하지 않은 원소는 $\mathbb F_{q^2}$ 로 갈라지는 이차 확대다.

# 활용

- [Deligne–Lusztig 이론](deligne-lusztig-theory.md). 분열 원환면에서 Deligne–Lusztig 다양체가 $G^F\mathbf U$ 와 같다는 것을 이 정리로 보이고, 그래서 Deligne–Lusztig 지표가 Borel 부분군에서 유도한 지표와 같다.
- 유한 Lie 형 군의 켤레류. $G^F$ 의 켤레류를 $G$ 의 $F$ 안정 켤레류로 묶고, 한 $F$ 안정 켤레류 안의 $G^F$ 켤레류는 중심화군의 성분군의 $F$ 켤레류로 센다[^3].
- 유한체 위 동차 공간의 유리점. 연결 대수군이 추이적으로 작용하는 $\mathbb F_q$ 위의 다양체는 $\mathbb F_q$ 점을 가진다. 매끄러운 평면 이차곡선이 유리점을 가진다는 것이 그 예다.

[^1]: S. Lang, "Algebraic groups over finite fields", *American Journal of Mathematics* 78 (1956), 555–563.

[^2]: R. Steinberg, *Endomorphisms of Linear Algebraic Groups*, Memoirs of the American Mathematical Society 80, 1968.

[^3]: F. Digne, J. Michel, *Representations of Finite Groups of Lie Type*, London Mathematical Society Student Texts 21, Cambridge University Press, 1991, 3장.

# 연관 문서

## 선수지식

- [대수군](algebraic-groups.md)
- [유한체](finite-fields.md)

## 더 알아보기

- [Deligne–Lusztig 이론](deligne-lusztig-theory.md)

#group_theory #algebra #number_theory
