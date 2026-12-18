# Chevalley 군

# 개요

**Chevalley 군(Chevalley group)** 은 복소 반단순 [Lie 대수](lie-algebras.md)의 괄호 규칙을 임의의 체 위로 옮겨 그 위에서 만든 군이다. 행렬식이 $1$ 인 $2\times 2$ 행렬을 성분이 $\mathbb F_5$ 의 원소인 것만 모아 $\pm I$ 를 같게 보면 원소가 $60$ 개인 군이 되고, 이것은 정이십면체의 회전군과 같다. 실수 행렬군은 Lie 대수 원소의 지수함수로 만들지만 유한체 위에서는 그 급수를 적을 수 없다. Chevalley 군은 [Chevalley 기저](chevalley-basis.md)에서 지수 급수가 정수 계수의 다항식이 되는 것을 써서, 근계 하나와 체 하나마다 군 하나를 만든다.

# 직관

실수 위에서 $\mathfrak{sl}(2)$ 의 원소 $tE$ 의 지수 $\exp(tE)$, 곧 $t^mE^m/m!$ 을 모든 $m$ 에 걸쳐 더한 급수가 $\mathrm{SL}(2,\mathbb R)$ 의 원소를 준다. $\mathbb F_p$ 위에서는 $m\ge p$ 일 때 $m!$ 이 $0$ 이라 이 급수를 적을 수 없다.

$E$ 는 $E^2=0$ 이므로 급수가 $I+tE$ 에서 끝난다. 이 행렬 $u$ 로 $\mathfrak{sl}(2)$ 의 기저 $E,H,F$ 를 켤레하면 다음 세 등식이 나온다.

$$
\begin{gathered}
uEu^{-1}=E\cr
uHu^{-1}=H-2tE\cr
uFu^{-1}=F+tH-t^2E
\end{gathered}
$$

계수가 $t$ 의 정수 계수 다항식이므로 $t$ 가 어느 체의 원소여도 이 식은 뜻이 있다.

이 켤레는 Chevalley 기저 문서의 $x_\alpha(t)=\exp(t\thinspace\mathrm{ad}\thinspace E)$ 와 같다. $\mathrm{ad}\thinspace E$ 는 $F$ 를 $H$ 로, $H$ 를 $-2E$ 로 보내므로 $F$ 는 $F+tH+(t^2/2)(-2E)$ 로 간다. 그래서 행렬을 쓰지 않고 Lie 대수의 괄호만으로 체 $K$ 위의 자기동형 $x_\alpha(t)$ 를 만들 수 있고, 이것들이 생성하는 군이 Chevalley 군이다.

# 정의

## Chevalley 군

$\mathfrak g$ 는 근 전체가 $\Phi$ 인 복소 반단순 Lie 대수, $\lbrace H_i\rbrace\cup\lbrace X_\alpha\rbrace$ 는 그 Chevalley 기저, $K$ 는 체다. Chevalley 기저 문서대로 $\mathfrak g_K=\mathfrak g_{\mathbb Z}\otimes_{\mathbb Z}K$ 와 그 자기동형 $x_\alpha(t)$ ($t\in K$) 를 둔다.

**Chevalley 군** $G(K)$ 는 $x_\alpha(t)$ ($\alpha\in\Phi$, $t\in K$) 가 생성하는 $\mathfrak g_K$ 의 자기동형군의 부분군이다. [근계](root-systems.md)의 유형이 $X_n$ 이면 $X_n(K)$ 로 쓰고, $K=\mathbb F_q$ 이면 $X_n(q)$ 로 쓴다.

$\alpha$ 마다 $U_\alpha=\lbrace x_\alpha(t):t\in K\rbrace$ 를 **근 부분군(root subgroup)** 이라 한다.

$\mathfrak{sl}(2)$ 에서 $x_\alpha(t)$ 는 직관 절의 $u=I+tE$ 에 의한 켤레이고, $x_{-\alpha}(t)$ 는 $I+tF$ 에 의한 켤레다. 이 두 행렬이 $\mathrm{SL}(2,K)$ 를 생성하고 켤레로는 $\pm I$ 가 같은 작용을 하므로 $A_1(K)=\mathrm{PSL}(2,K)$ 다. 같은 방식으로 $A_{n-1}(K)=\mathrm{PSL}(n,K)$ 이고, $x_{\varepsilon_i-\varepsilon_j}(t)$ 는 $I+tE_{ij}$ 에 의한 켤레다.

# 성질

## 근 부분군 사이의 관계

$x_\alpha(t)x_\alpha(u)=x_\alpha(t+u)$ 이므로 $U_\alpha$ 는 $K$ 의 덧셈군과 동형이다. 서로 다른 두 근 $\alpha,\beta$ ($\beta\ne-\alpha$) 의 원소 사이에는 다음 두 규칙으로 된 Chevalley 교환자 공식(Chevalley commutator formula)이 성립한다[^1].

- $\alpha+\beta$ 가 근이 아니면 $x_\alpha(t)$ 와 $x_\beta(u)$ 는 교환한다.
- $\alpha+\beta$ 가 근이면 교환자 $x_\alpha(t)x_\beta(u)x_\alpha(t)^{-1}x_\beta(u)^{-1}$ 은 $i\alpha+j\beta$ ($i,j\ge 1$) 꼴의 근 $\gamma$ 마다 $x_\gamma(c\thinspace t^iu^j)$ 를 정해진 순서로 곱한 것이고, 각 $c$ 는 구조상수로 정해지는 정수다.

$\mathrm{PSL}(3,K)$ 에서는 행렬 계산으로 다음 등식이 나온다. 근 $\varepsilon_1-\varepsilon_2$ 와 $\varepsilon_2-\varepsilon_3$ 의 합이 $\varepsilon_1-\varepsilon_3$ 하나뿐이므로 교환자도 인자 하나다.

$$
(I+tE_{12})(I+uE_{23})(I-tE_{12})(I-uE_{23})=I+tu\thinspace E_{13}
$$

## 위수

$\Phi$ 의 양근이 $N$ 개이고 [Weyl 군](weyl-groups.md)의 불변 다항식환의 생성원 차수가 $d_1,\dots,d_n$ 이면 다음 위수 공식이 성립한다[^2]. 여기서 $d$ 는 $q-1$ 과 근계로 정해지는 작은 양의 정수다.

$$
\vert X_n(q)\vert=\frac1d\thinspace q^N\prod(q^{d_i}-1)
$$

곱은 $i=1,\dots,n$ 에 걸친다. $A_{n-1}$ 에서는 $N=n(n-1)/2$, 차수가 $2,3,\dots,n$, $d=\gcd(n,q-1)$ 이라 다음 식이 된다.

$$
\vert\mathrm{PSL}(n,\mathbb F_q)\vert=\frac{1}{\gcd(n,q-1)}\thinspace q^{n(n-1)/2}\prod(q^i-1)
$$

곱은 $i=2,\dots,n$ 에 걸친다. $n=2$, $q=5$ 이면 $5\cdot 24/2=60$ 이고, $q=7$ 이면 $7\cdot 48/2=168$ 이다.

## 단순성

$\Phi$ 가 기약이면 $X_n(K)$ 는 단순군이다. 예외는 $A_1(2)$, $A_1(3)$, $B_2(2)$, $G_2(2)$ 넷뿐이다[^3]. $A_1(2)=\mathrm{PSL}(2,\mathbb F_2)$ 는 원소가 $6$ 개로 세 점의 순열군과 같고, $A_1(3)$ 은 원소가 $12$ 개로 네 점의 짝순열군과 같아서 둘 다 단순군이 아니다.

증명은 Bruhat 분해에서 시작한다. 양근의 근 부분군들이 생성하는 부분군 $U$ 의 정규화군을 $B$ 라 하면, $G(K)$ 는 Weyl 군의 원소 $w$ 마다의 이중 잉여류 $BwB$ 들로 겹치지 않게 나뉜다. 이 분해를 Bruhat 분해(Bruhat decomposition)라 한다. 이 분해로 $B$ 를 포함하는 부분군이 단순근의 부분집합으로 분류되고, $\Phi$ 가 기약이면 정규 부분군 $H$ 에 대해 $HB$ 는 $B$ 이거나 $G(K)$ 다. 여기에 예외 넷을 빼면 $G(K)$ 가 자기 교환자군과 같다는 사실을 합쳐 $H$ 가 자명하거나 전체임을 보인다[^1].

$\mathrm{PSL}(n,K)$ 에서 $B$ 는 상삼각행렬의 상이고 $W$ 는 순열행렬이며, Bruhat 분해는 Gauss 소거의 행 연산을 정리한 것이다.

# 활용

- 유한 단순군 분류. $X_n(q)$ 와 그 [뒤틀린 변종](twisted-chevalley-groups.md)들이 [유한 단순군 분류](finite-simple-groups.md)의 Lie 형 군 16 족이다. 뒤틀린 변종은 Dynkin 도표의 대칭과 체의 자기동형을 합친 $G(\mathbb F_{q^k})$ 의 자기동형의 고정점으로 만든다(Steinberg, Suzuki, Ree)[^2].
- 대수군의 유리점. $K$ 가 대수적으로 닫힌 체이면 $G(K)$ 는 [대수군](algebraic-groups.md) 문서의 분류에서 수반형(adjoint type) 반단순군이다. 유한체에서는 그 $\mathbb F_q$ 점 군의 부분군이고, $\mathrm{PSL}(n,\mathbb F_q)$ 는 $\mathrm{PGL}(n,\mathbb F_q)$ 에서 지수가 $\gcd(n,q-1)$ 인 부분군이다. 유한체 위 [깃발다양체](flag-varieties.md)의 점 개수, 곧 Weyl 군의 원소 $w$ 마다 $q^{\ell(w)}$ 를 더한 값은 Bruhat 분해에서 나온다. $\ell(w)$ 는 $w$ 를 단순 반사의 곱으로 쓸 때 필요한 가장 적은 개수다.
- 작은 군의 동형. 위수 공식과 단순성으로 위수가 같은 단순군을 비교한다. $\mathrm{PSL}(2,\mathbb F_4)$ 와 $\mathrm{PSL}(2,\mathbb F_5)$ 는 위수가 $60$ 으로 같고 둘 다 다섯 점의 짝순열군과 동형이다.

[^1]: R. Steinberg, *Lectures on Chevalley Groups*, University Lecture Series 66, American Mathematical Society, 2016, §3. 교환자 공식과 Bruhat 분해.

[^2]: R. W. Carter, *Simple Groups of Lie Type*, Wiley, 1972, 9장과 13–14장. 위수 공식과 뒤틀린 군.

[^3]: C. Chevalley, "Sur certains groupes simples", *Tôhoku Mathematical Journal* 7 (1955), 14–66.

# 연관 문서

## 선수지식

- [Chevalley 기저](chevalley-basis.md)

## 더 알아보기

- [뒤틀린 Chevalley 군](twisted-chevalley-groups.md)
- [Deligne–Lusztig 이론](deligne-lusztig-theory.md)
- [Steinberg 표현](steinberg-representation.md)
- [Harish-Chandra 유도](harish-chandra-induction.md)

#group_theory #algebra #linear_algebra
